// Point d'entrée du backend sur Vercel : toutes les adresses /api/… arrivent ici (voir vercel.json)
import { DATABASE_URL } from '../backend/src/config.js';

// Sans base de données, on répond 404 : le site passe alors par WhatsApp, sans comptes
const sansBase = (_req, res) => {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end('{"erreur":"Adresse inconnue."}');
};

export default DATABASE_URL ? (await import('../backend/src/app.js')).app : sansBase;
