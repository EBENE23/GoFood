import { randomBytes } from 'node:crypto';
import pg from 'pg';
import { DATABASE_URL, JWT_SECRET } from '../config.js';

const connexions = new pg.Pool({ connectionString: DATABASE_URL, max: 3, idleTimeoutMillis: 5000, connectionTimeoutMillis: 10000 });
connexions.on('error', erreur => console.error('PostgreSQL :', erreur.message)); // connexion inactive coupée : la suivante sera neuve

const MAINTENANT = "to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI:SS')";
// Tout part en une fois, donc en une seule transaction ; le verrou évite deux créations simultanées
const TABLES = `
    SELECT pg_advisory_xact_lock(20231);
    CREATE TABLE IF NOT EXISTS utilisateurs (
        id           SERIAL PRIMARY KEY,
        nom          TEXT NOT NULL,
        email        TEXT NOT NULL UNIQUE,
        mot_de_passe TEXT NOT NULL,
        cree_le      TEXT NOT NULL DEFAULT ${MAINTENANT}
    );
    CREATE TABLE IF NOT EXISTS commandes (
        id             SERIAL PRIMARY KEY,
        utilisateur_id INTEGER REFERENCES utilisateurs(id),
        nom            TEXT NOT NULL,
        telephone      TEXT NOT NULL,
        mode           TEXT NOT NULL CHECK (mode IN ('livraison', 'emporter')),
        adresse        TEXT,
        note           TEXT,
        total          INTEGER NOT NULL,
        cree_le        TEXT NOT NULL DEFAULT ${MAINTENANT}
    );
    CREATE TABLE IF NOT EXISTS commande_lignes (
        commande_id INTEGER NOT NULL REFERENCES commandes(id),
        plat_id     TEXT NOT NULL,
        nom         TEXT NOT NULL,
        prix        INTEGER NOT NULL,
        quantite    INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS commande_lignes_commande ON commande_lignes (commande_id);
    CREATE TABLE IF NOT EXISTS messages (
        id      SERIAL PRIMARY KEY,
        nom     TEXT NOT NULL,
        email   TEXT NOT NULL,
        message TEXT NOT NULL,
        cree_le TEXT NOT NULL DEFAULT ${MAINTENANT}
    );
    CREATE TABLE IF NOT EXISTS reglages (nom TEXT PRIMARY KEY, valeur TEXT NOT NULL);
`;

// Les tables sont créées à la première requête ; en cas d'échec, la suivante réessaie
let preparation;
const preparer = () => preparation ??= connexions.query(TABLES).catch(erreur => { preparation = undefined; throw erreur; });

export async function lire(sql, ...valeurs) {
    await preparer();
    let n = 0;
    return (await connexions.query(sql.replace(/\?/g, () => `$${++n}`), valeurs)).rows;
}

export async function ajouterCommande(c, details) {
    // Une seule instruction : la commande et ses plats passent ensemble ou pas du tout
    const [{ id }] = await lire(`
        WITH commande AS (
            INSERT INTO commandes (utilisateur_id, nom, telephone, mode, adresse, note, total)
            VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id
        ), lignes AS (
            INSERT INTO commande_lignes (commande_id, plat_id, nom, prix, quantite)
            SELECT commande.id, l.id, l.nom, l.prix, l.quantite
            FROM commande, json_to_recordset(?::json) AS l(id TEXT, nom TEXT, prix INTEGER, quantite INTEGER)
        )
        SELECT id FROM commande`,
    c.utilisateur, c.nom, c.telephone, c.mode, c.adresse, c.note, c.total, JSON.stringify(details));
    return id;
}

// Créée une seule fois puis gardée dans la base : toutes les copies du backend signent avec la même
let cle;
export async function cleSecrete() {
    if (JWT_SECRET) return JWT_SECRET;
    if (cle) return cle;
    await lire("INSERT INTO reglages (nom, valeur) VALUES ('cle_sessions', ?) ON CONFLICT (nom) DO NOTHING", randomBytes(48).toString('hex'));
    const [{ valeur }] = await lire("SELECT valeur FROM reglages WHERE nom = 'cle_sessions'");
    return cle = valeur;
}
