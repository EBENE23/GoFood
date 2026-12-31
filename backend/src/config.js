import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const fichierEnv = join(racine, '.env');
if (existsSync(fichierEnv)) process.loadEnvFile(fichierEnv);

export const PORT = Number(process.env.PORT) || 4000;
export const VERCEL = Boolean(process.env.VERCEL);
export const PRODUCTION = VERCEL || process.env.NODE_ENV === 'production';
export const DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
export const JWT_SECRET = process.env.JWT_SECRET || '';
export const DOSSIER_DONNEES = process.env.GOFOOD_DATA || join(racine, 'data');
export const DOSSIER_SITE = join(racine, '..', 'frontend', 'dist');
export const FICHIER_CARTE = join(racine, '..', 'frontend', 'src', 'carte.json');
