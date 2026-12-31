// Les mêmes tests, sur PostgreSQL et par l'entrée de Vercel
import { PGlite } from '@electric-sql/pglite';
import { PGLiteSocketServer } from '@electric-sql/pglite-socket';
import { createServer } from 'node:net';

const port = await new Promise(pret => {
    const s = createServer().listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => pret(p)); });
});
const serveur = new PGLiteSocketServer({ db: await PGlite.create(), port, host: '127.0.0.1', maxConnections: 5 });
await serveur.start();
process.env.VERCEL = '1';
process.env.DATABASE_URL = `postgres://postgres:postgres@127.0.0.1:${port}/postgres?sslmode=disable`;
await import('./api.test.js');
