import jwt from 'jsonwebtoken';
import { base } from './base.js';
import { JWT_SECRET, PRODUCTION } from './config.js';

const NOM = 'gofood_session';
const DUREE = 7 * 24 * 60 * 60; // 7 jours, en secondes
// httpOnly : illisible en JavaScript. sameSite strict : jamais envoyé depuis un autre site.
const options = { httpOnly: true, sameSite: 'strict', secure: PRODUCTION, path: '/' };

export function ouvrirSession(res, id) {
    const jeton = jwt.sign({}, JWT_SECRET, { subject: String(id), expiresIn: DUREE, algorithm: 'HS256' });
    res.cookie(NOM, jeton, { ...options, maxAge: DUREE * 1000 });
}

export const fermerSession = res => res.clearCookie(NOM, options);

// Ajoute req.utilisateur (ou null) à chaque requête
export function lireSession(req, _res, next) {
    req.utilisateur = null;
    const jeton = req.headers.cookie?.split('; ').find(c => c.startsWith(`${NOM}=`))?.slice(NOM.length + 1);
    if (jeton) {
        try {
            const { sub } = jwt.verify(jeton, JWT_SECRET, { algorithms: ['HS256'] });
            req.utilisateur = base.prepare('SELECT id, nom, email FROM utilisateurs WHERE id = ?').get(Number(sub)) ?? null;
        } catch { /* jeton expiré ou falsifié : visiteur non connecté */ }
    }
    next();
}

export function exigerConnexion(req, res, next) {
    if (!req.utilisateur) return res.status(401).json({ erreur: 'Connectez-vous pour continuer.' });
    next();
}
