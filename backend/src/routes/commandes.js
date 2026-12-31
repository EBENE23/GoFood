import { Router } from 'express';
import { ajouterCommande, lire } from '../base.js';
import { carte } from '../carte.js';
import { exigerConnexion } from '../session.js';
import { ErreurSaisie, telephone, texte, texteFacultatif } from '../validation.js';

export const commandes = Router();

commandes.post('/', async (req, res) => {
    const { nom, telephone: tel, mode, adresse, note, lignes } = req.body ?? {};
    if (!Array.isArray(lignes) || !lignes.length || lignes.length > 50) throw new ErreurSaisie('Votre addition est vide.');
    if (mode !== 'livraison' && mode !== 'emporter') throw new ErreurSaisie('Choisissez la livraison ou le retrait sur place.');

    // Les prix viennent toujours de la carte du restaurant, jamais du navigateur
    const vus = new Set();
    const details = lignes.map(ligne => {
        const plat = carte.find(p => p.id === ligne?.id);
        if (!plat || vus.has(plat.id)) throw new ErreurSaisie("Un des plats n'est plus à la carte.");
        if (!Number.isInteger(ligne.quantite) || ligne.quantite < 1 || ligne.quantite > 50) throw new ErreurSaisie(`${plat.nom} : la quantité doit être entre 1 et 50.`);
        vus.add(plat.id);
        return { id: plat.id, nom: plat.nom, prix: plat.prix, quantite: ligne.quantite };
    });
    const total = details.reduce((somme, l) => somme + l.prix * l.quantite, 0);
    const numero = await ajouterCommande({
        utilisateur: req.utilisateur?.id ?? null,
        nom: texte(nom, 'Nom', { max: 100 }),
        telephone: telephone(tel),
        mode,
        adresse: mode === 'livraison' ? texte(adresse, 'Adresse de livraison', { max: 300 }) : null,
        note: texteFacultatif(note, 'Note', { max: 500 }),
        total,
    }, details);
    res.status(201).json({ numero, total });
});

// Les commandes de la personne connectée
commandes.get('/', exigerConnexion, async (req, res) => {
    const liste = await lire('SELECT id AS numero, total, mode, cree_le AS date FROM commandes WHERE utilisateur_id = ? ORDER BY id DESC LIMIT 20', req.utilisateur.id);
    const lignes = await Promise.all(liste.map(c => lire('SELECT nom, quantite FROM commande_lignes WHERE commande_id = ?', c.numero)));
    res.json(liste.map((c, i) => ({ ...c, date: `${c.date.replace(' ', 'T')}Z`, lignes: lignes[i] })));
});
