// Point d'entrée du backend pour Vercel, en réserve : le site en ligne fonctionne sans backend
import { DATABASE_URL } from './config.js';

// Sans base de données, on répond 404 : le site passe alors par WhatsApp, sans comptes
const sansBase = (_req, res) => {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end('{"erreur":"Adresse inconnue."}');
};

export default DATABASE_URL ? (await import('./app.js')).app : sansBase;
