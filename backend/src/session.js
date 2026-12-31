import jwt from 'jsonwebtoken';
import { cleSecrete, lire } from './base.js';
import { PRODUCTION } from './config.js';

const NOM = 'gofood_session';
const DUREE = 7 * 24 * 60 * 60; // 7 jours, en secondes
// httpOnly : illisible en JavaScript. sameSite strict : jamais envoyé depuis un autre site.
const options = { httpOnly: true, sameSite: 'strict', secure: PRODUCTION, path: '/' };

export async function ouvrirSession(res, id) {
    const jeton = jwt.sign({}, await cleSecrete(), { subject: String(id), expiresIn: DUREE, algorithm: 'HS256' });
    res.cookie(NOM, jeton, { ...options, maxAge: DUREE * 1000 });
}

export const fermerSession = res => res.clearCookie(NOM, options);

// Ajoute req.utilisateur (ou null) à chaque requête
export async function lireSession(req, _res, next) {
    req.utilisateur = null;
    const jeton = req.headers.cookie?.split('; ').find(c => c.startsWith(`${NOM}=`))?.slice(NOM.length + 1);
    if (jeton) {
        const cle = await cleSecrete();
        let id;
        try {
            id = Number(jwt.verify(jeton, cle, { algorithms: ['HS256'] }).sub);
        } catch { /* jeton expiré ou falsifié : visiteur non connecté */ }
        if (id) [req.utilisateur = null] = await lire('SELECT id, nom, email FROM utilisateurs WHERE id = ?', id);
    }
    next();
}

export function exigerConnexion(req, res, next) {
    if (!req.utilisateur) return res.status(401).json({ erreur: 'Connectez-vous pour continuer.' });
    next();
}
