import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const fichierEnv = join(racine, '.env');
if (existsSync(fichierEnv)) process.loadEnvFile(fichierEnv);

export const PORT = Number(process.env.PORT) || 4000;
export const PRODUCTION = process.env.NODE_ENV === 'production';
export const DOSSIER_DONNEES = process.env.GOFOOD_DATA || join(racine, 'data');
export const DOSSIER_SITE = join(racine, '..', 'frontend', 'dist');
export const FICHIER_CARTE = join(racine, '..', 'frontend', 'src', 'carte.json');

mkdirSync(DOSSIER_DONNEES, { recursive: true });

// Clé qui signe les sessions : créée au premier lancement puis conservée dans data/
function lireSecret() {
    if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
    const fichier = join(DOSSIER_DONNEES, 'secret.key');
    if (!existsSync(fichier)) writeFileSync(fichier, randomBytes(48).toString('hex'), { mode: 0o600 });
    return readFileSync(fichier, 'utf8');
}
export const JWT_SECRET = lireSecret();
