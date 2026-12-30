import { Router } from 'express';
import { base } from '../base.js';

export const plats = Router();

plats.get('/', (_req, res) => {
    res.json(base.prepare('SELECT id, nom, prix, description, image, alt, etiquette FROM plats ORDER BY ordre').all());
});
