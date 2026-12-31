import { readFileSync } from 'node:fs';
import { FICHIER_CARTE } from './config.js';

// Les plats et leurs prix : un seul fichier, partagé avec le site
export const carte = JSON.parse(readFileSync(FICHIER_CARTE, 'utf8'));
