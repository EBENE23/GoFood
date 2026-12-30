import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { DOSSIER_DONNEES } from './config.js';

export const base = new DatabaseSync(join(DOSSIER_DONNEES, 'gofood.db'));

base.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS plats (
        id          TEXT PRIMARY KEY,
        nom         TEXT NOT NULL,
        prix        INTEGER NOT NULL,
        description TEXT NOT NULL,
        image       TEXT NOT NULL,
        alt         TEXT NOT NULL,
        etiquette   TEXT,
        ordre       INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS utilisateurs (
        id           INTEGER PRIMARY KEY,
        nom          TEXT NOT NULL,
        email        TEXT NOT NULL UNIQUE,
        mot_de_passe TEXT NOT NULL,
        cree_le      TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS commandes (
        id             INTEGER PRIMARY KEY,
        utilisateur_id INTEGER REFERENCES utilisateurs(id),
        nom            TEXT NOT NULL,
        telephone      TEXT NOT NULL,
        mode           TEXT NOT NULL CHECK (mode IN ('livraison', 'emporter')),
        adresse        TEXT,
        note           TEXT,
        total          INTEGER NOT NULL,
        cree_le        TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS commande_lignes (
        commande_id INTEGER NOT NULL REFERENCES commandes(id),
        plat_id     TEXT NOT NULL REFERENCES plats(id),
        nom         TEXT NOT NULL,
        prix        INTEGER NOT NULL,
        quantite    INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS messages (
        id      INTEGER PRIMARY KEY,
        nom     TEXT NOT NULL,
        email   TEXT NOT NULL,
        message TEXT NOT NULL,
        cree_le TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
`);

// La carte de départ. Un plat déjà présent dans la base n'est pas écrasé.
const carte = [
    ['eru', 'Eru', 4500, 'Eru mijoté, water fufu et saveurs du terroir.', '/images/eru.avif', "Plat traditionnel d'eru", 'Le favori'],
    ['ndole', 'Ndolé', 4000, 'Le classique camerounais, riche et délicatement parfumé.', '/images/ndole.webp', 'Plat de ndolé accompagné', 'Classique'],
    ['poulet-dg', 'Poulet DG', 5000, 'Poulet tendre, plantain mûr et légumes sautés.', '/images/poulet-dg.jpg', 'Assiette de poulet DG', null],
    ['poisson-braise', 'Poisson braisé', 4500, 'Poisson grillé au feu, relevé de sa marinade maison.', '/images/poisson-braise.jpg', 'Poisson braisé accompagné', 'Au feu de bois'],
    ['koki', 'Koki', 2000, 'Un gâteau de haricots fondant, cuit à la vapeur.', '/images/koki.jpg', 'Koki traditionnel', null],
    ['okok', 'Okok', 2500, "Feuilles d'okok cuisinées dans une sauce onctueuse.", '/images/okok.jpg', "Plat d'okok", null],
];
const ajouter = base.prepare('INSERT OR IGNORE INTO plats (id, nom, prix, description, image, alt, etiquette, ordre) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
carte.forEach((plat, i) => ajouter.run(...plat, i));
