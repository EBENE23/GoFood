import { Router } from 'express';
import { base } from '../base.js';
import { exigerConnexion } from '../session.js';
import { ErreurSaisie, telephone, texte, texteFacultatif } from '../validation.js';

export const commandes = Router();

commandes.post('/', (req, res) => {
    const { nom, telephone: tel, mode, adresse, note, lignes } = req.body ?? {};
    if (!Array.isArray(lignes) || !lignes.length || lignes.length > 50) throw new ErreurSaisie('Votre addition est vide.');
    if (mode !== 'livraison' && mode !== 'emporter') throw new ErreurSaisie('Choisissez la livraison ou le retrait sur place.');

    // Les prix viennent toujours de la base, jamais du navigateur
    const chercher = base.prepare('SELECT id, nom, prix FROM plats WHERE id = ?');
    const vus = new Set();
    const details = lignes.map(ligne => {
        const plat = typeof ligne?.id === 'string' ? chercher.get(ligne.id) : null;
        if (!plat || vus.has(plat.id)) throw new ErreurSaisie("Un des plats n'est plus à la carte.");
        if (!Number.isInteger(ligne.quantite) || ligne.quantite < 1 || ligne.quantite > 50) throw new ErreurSaisie(`${plat.nom} : la quantité doit être entre 1 et 50.`);
        vus.add(plat.id);
        return { ...plat, quantite: ligne.quantite };
    });
    const total = details.reduce((somme, l) => somme + l.prix * l.quantite, 0);
    const valeurs = [
        req.utilisateur?.id ?? null,
        texte(nom, 'Nom', { max: 100 }),
        telephone(tel),
        mode,
        mode === 'livraison' ? texte(adresse, 'Adresse de livraison', { max: 300 }) : null,
        texteFacultatif(note, 'Note', { max: 500 }),
        total,
    ];

    base.exec('BEGIN');
    let numero;
    try {
        numero = Number(base.prepare('INSERT INTO commandes (utilisateur_id, nom, telephone, mode, adresse, note, total) VALUES (?, ?, ?, ?, ?, ?, ?)').run(...valeurs).lastInsertRowid);
        const ajouter = base.prepare('INSERT INTO commande_lignes (commande_id, plat_id, nom, prix, quantite) VALUES (?, ?, ?, ?, ?)');
        details.forEach(l => ajouter.run(numero, l.id, l.nom, l.prix, l.quantite));
        base.exec('COMMIT');
    } catch (erreur) {
        base.exec('ROLLBACK');
        throw erreur;
    }
    res.status(201).json({ numero, total });
});

// Les commandes de la personne connectée
commandes.get('/', exigerConnexion, (req, res) => {
    const lignes = base.prepare('SELECT nom, quantite FROM commande_lignes WHERE commande_id = ?');
    const liste = base.prepare('SELECT id AS numero, total, mode, cree_le AS date FROM commandes WHERE utilisateur_id = ? ORDER BY id DESC LIMIT 20').all(req.utilisateur.id);
    res.json(liste.map(c => ({ ...c, date: `${c.date.replace(' ', 'T')}Z`, lignes: lignes.all(c.numero) })));
});
