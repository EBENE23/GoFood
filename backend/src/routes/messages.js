import { Router } from 'express';
import { lire } from '../base.js';
import { email, texte } from '../validation.js';

export const messages = Router();

messages.post('/', async (req, res) => {
    const { nom, email: adresse, message } = req.body ?? {};
    await lire('INSERT INTO messages (nom, email, message) VALUES (?, ?, ?)',
        texte(nom, 'Nom', { max: 100 }), email(adresse), texte(message, 'Message', { max: 2000 }));
    res.status(201).json({ ok: true });
});
