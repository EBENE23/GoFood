import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';

// Base temporaire : les tests ne touchent jamais aux vraies données
process.env.GOFOOD_DATA = mkdtempSync(join(tmpdir(), 'gofood-test-'));
// Sur PostgreSQL, on passe par l'entrée prévue pour Vercel
const { app } = process.env.DATABASE_URL ? { app: (await import('../src/vercel.js')).default } : await import('../src/app.js');
const { createServer } = await import('node:http');

let serveur, url;
before(() => new Promise(pret => {
    serveur = createServer(app).listen(0, '127.0.0.1', () => { url = `http://127.0.0.1:${serveur.address().port}/api`; pret(); });
}));
after(() => serveur.close());

const envoyer = (chemin, corps, cookie = '') => fetch(url + chemin, {
    method: 'POST', headers: { 'Content-Type': 'application/json', cookie }, body: JSON.stringify(corps),
});
const commande = { nom: 'Test', telephone: '+237 600 000 000', mode: 'livraison', adresse: 'Odza', lignes: [{ id: 'eru', quantite: 2 }, { id: 'koki', quantite: 1 }] };

test('la carte contient les six plats', async () => {
    const plats = await (await fetch(`${url}/plats`)).json();
    assert.equal(plats.length, 6);
    assert.equal(plats[0].nom, 'Eru');
});

test('le total est calculé par le serveur, pas par le client', async () => {
    const r = await envoyer('/commandes', { ...commande, total: 1, lignes: commande.lignes.map(l => ({ ...l, prix: 1 })) });
    assert.equal(r.status, 201);
    assert.equal((await r.json()).total, 11000);
});

test('les commandes incorrectes sont refusées', async () => {
    for (const faute of [{ lignes: [] }, { lignes: [{ id: 'pizza', quantite: 1 }] }, { lignes: [{ id: 'eru', quantite: -3 }] }, { lignes: [{ id: 'eru', quantite: 1.5 }] }, { adresse: ' ' }, { telephone: 'abc' }, { mode: 'fusee' }]) {
        assert.equal((await envoyer('/commandes', { ...commande, ...faute })).status, 400, JSON.stringify(faute));
    }
});

test('à emporter, aucune adresse demandée', async () => {
    assert.equal((await envoyer('/commandes', { ...commande, mode: 'emporter', adresse: '' })).status, 201);
});

test('inscription, historique, connexion, déconnexion', async () => {
    const compte = { nom: 'Awa', email: 'Awa@Exemple.com', motDePasse: 'motdepasse1' };
    const r = await envoyer('/compte/inscription', compte);
    assert.equal(r.status, 201);
    const entete = r.headers.get('set-cookie');
    assert.match(entete, /HttpOnly/);
    assert.match(entete, /SameSite=Strict/);
    const cookie = entete.split(';')[0];

    await envoyer('/commandes', commande, cookie);
    const historique = await (await fetch(`${url}/commandes`, { headers: { cookie } })).json();
    assert.equal(historique.length, 1);
    assert.equal(historique[0].lignes.length, 2);

    assert.equal((await envoyer('/compte/inscription', compte)).status, 409);
    assert.equal((await envoyer('/compte/connexion', { ...compte, motDePasse: 'mauvais-mdp' })).status, 401);
    assert.equal((await envoyer('/compte/connexion', compte)).status, 200);
    assert.equal((await envoyer('/compte/deconnexion', {}, cookie)).status, 204);
});

test("l'historique est réservé aux personnes connectées", async () => {
    assert.equal((await fetch(`${url}/commandes`)).status, 401);
    assert.equal((await fetch(`${url}/commandes`, { headers: { cookie: 'gofood_session=faux' } })).status, 401);
});

test('messages et JSON illisible', async () => {
    assert.equal((await envoyer('/messages', { nom: 'A', email: 'a@b.cm', message: 'Bonjour' })).status, 201);
    assert.equal((await envoyer('/messages', { nom: 'A', email: 'pas-un-email', message: 'Bonjour' })).status, 400);
    const r = await fetch(`${url}/messages`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{oups' });
    assert.equal(r.status, 400);
});

test('les envois répétés sont limités', async () => {
    let dernier;
    for (let i = 0; i < 21; i++) dernier = await envoyer('/messages', {});
    assert.equal(dernier.status, 429);
});
