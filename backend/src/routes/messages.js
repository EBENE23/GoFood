import { Router } from 'express';
import { base } from '../base.js';
import { email, texte } from '../validation.js';

export const messages = Router();

messages.post('/', (req, res) => {
    const { nom, email: adresse, message } = req.body ?? {};
    base.prepare('INSERT INTO messages (nom, email, message) VALUES (?, ?, ?)')
        .run(texte(nom, 'Nom', { max: 100 }), email(adresse), texte(message, 'Message', { max: 2000 }));
    res.status(201).json({ ok: true });
});
