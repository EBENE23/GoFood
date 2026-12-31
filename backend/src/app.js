import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DOSSIER_SITE, VERCEL } from './config.js';
import { commandes } from './routes/commandes.js';
import { compte } from './routes/compte.js';
import { messages } from './routes/messages.js';
import { plats } from './routes/plats.js';
import { lireSession } from './session.js';
import { ErreurSaisie } from './validation.js';

// Limite les envois répétés (spam, essais de mots de passe)
const limite = nombre => rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: nombre,
    skip: req => req.method === 'GET',
    standardHeaders: true,
    legacyHeaders: false,
    message: { erreur: 'Trop de tentatives. Réessayez dans quelques minutes.' },
});

export const app = express();
if (VERCEL) app.set('trust proxy', 1); // la vraie adresse du visiteur, pour limiter les envois

app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            frameSrc: ['https://www.google.com', 'https://maps.google.com'], // la carte Google Maps
            upgradeInsecureRequests: null, // le site doit aussi marcher en http://localhost
        },
    },
}));
app.use(express.json({ limit: '20kb' }));

const api = express.Router();
api.use(lireSession);
api.use('/plats', plats);
api.use('/messages', limite(20), messages);
api.use('/commandes', limite(20), commandes);
api.use('/compte', limite(20), compte);
api.use((_req, res) => res.status(404).json({ erreur: 'Adresse inconnue.' }));
app.use('/api', api);

// En production, Express sert aussi le site React compilé (npm run build)
if (existsSync(DOSSIER_SITE)) {
    app.use(express.static(DOSSIER_SITE));
    app.get('/', (_req, res) => res.sendFile(join(DOSSIER_SITE, 'index.html')));
}

app.use((erreur, _req, res, _next) => {
    if (erreur instanceof ErreurSaisie) return res.status(erreur.statut).json({ erreur: erreur.message });
    if (erreur.status >= 400 && erreur.status < 500) return res.status(erreur.status).json({ erreur: 'Requête illisible.' });
    console.error(erreur);
    res.status(500).json({ erreur: 'Un problème est survenu. Réessayez dans un instant.' });
});
