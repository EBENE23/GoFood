import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { base } from '../base.js';
import { fermerSession, ouvrirSession } from '../session.js';
import { email, ErreurSaisie, texte } from '../validation.js';

export const compte = Router();

// bcrypt ne lit que les 72 premiers octets : on refuse au-delà plutôt que de tronquer
function motDePasse(valeur) {
    if (typeof valeur !== 'string' || valeur.length < 8) throw new ErreurSaisie('Mot de passe : 8 caractères minimum.');
    if (Buffer.byteLength(valeur) > 72) throw new ErreurSaisie('Mot de passe : trop long.');
    return valeur;
}

compte.get('/', (req, res) => res.json(req.utilisateur));

compte.post('/inscription', async (req, res) => {
    const nom = texte(req.body?.nom, 'Nom', { max: 100 });
    const adresse = email(req.body?.email);
    const empreinte = await bcrypt.hash(motDePasse(req.body?.motDePasse), 10);
    const { changes, lastInsertRowid } = base
        .prepare('INSERT INTO utilisateurs (nom, email, mot_de_passe) VALUES (?, ?, ?) ON CONFLICT (email) DO NOTHING')
        .run(nom, adresse, empreinte);
    if (!changes) throw new ErreurSaisie('Un compte existe déjà avec cet e-mail.', 409);
    const id = Number(lastInsertRowid);
    ouvrirSession(res, id);
    res.status(201).json({ id, nom, email: adresse });
});

compte.post('/connexion', async (req, res) => {
    const adresse = email(req.body?.email);
    const saisi = typeof req.body?.motDePasse === 'string' ? req.body.motDePasse : '';
    const trouve = base.prepare('SELECT * FROM utilisateurs WHERE email = ?').get(adresse);
    if (!trouve || !(await bcrypt.compare(saisi, trouve.mot_de_passe))) throw new ErreurSaisie('E-mail ou mot de passe incorrect.', 401);
    ouvrirSession(res, trouve.id);
    res.json({ id: trouve.id, nom: trouve.nom, email: trouve.email });
});

compte.post('/deconnexion', (_req, res) => {
    fermerSession(res);
    res.status(204).end();
});
