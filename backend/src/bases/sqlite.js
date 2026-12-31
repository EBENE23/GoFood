import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { carte } from '../carte.js';
import { DOSSIER_DONNEES, JWT_SECRET } from '../config.js';

mkdirSync(DOSSIER_DONNEES, { recursive: true });
const base = new DatabaseSync(join(DOSSIER_DONNEES, 'gofood.db'));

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

// La base suit carte.json à chaque démarrage
const ajouter = base.prepare(`INSERT INTO plats (id, nom, prix, description, image, alt, etiquette, ordre) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT (id) DO UPDATE SET nom = excluded.nom, prix = excluded.prix, description = excluded.description,
        image = excluded.image, alt = excluded.alt, etiquette = excluded.etiquette, ordre = excluded.ordre`);
carte.forEach((p, i) => ajouter.run(p.id, p.nom, p.prix, p.description, p.image, p.alt, p.etiquette ?? null, i));

export const lire = async (sql, ...valeurs) => base.prepare(sql).all(...valeurs);

export async function ajouterCommande(c, details) {
    base.exec('BEGIN');
    try {
        const { id } = base.prepare('INSERT INTO commandes (utilisateur_id, nom, telephone, mode, adresse, note, total) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id')
            .get(c.utilisateur, c.nom, c.telephone, c.mode, c.adresse, c.note, c.total);
        const ligne = base.prepare('INSERT INTO commande_lignes (commande_id, plat_id, nom, prix, quantite) VALUES (?, ?, ?, ?, ?)');
        details.forEach(l => ligne.run(id, l.id, l.nom, l.prix, l.quantite));
        base.exec('COMMIT');
        return id;
    } catch (erreur) {
        base.exec('ROLLBACK');
        throw erreur;
    }
}

// Créée au premier lancement puis conservée dans data/
function lireCle() {
    const fichier = join(DOSSIER_DONNEES, 'secret.key');
    if (!existsSync(fichier)) writeFileSync(fichier, randomBytes(48).toString('hex'), { mode: 0o600 });
    return readFileSync(fichier, 'utf8');
}
const cle = JWT_SECRET || lireCle();
export const cleSecrete = async () => cle;
