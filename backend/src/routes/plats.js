import { Router } from 'express';
import { carte } from '../carte.js';

export const plats = Router();

plats.get('/', (_req, res) => res.json(carte));
