import { app } from './app.js';
import { PORT } from './config.js';

app.listen(PORT, erreur => {
    if (erreur) {
        console.error(erreur.code === 'EADDRINUSE' ? `Le port ${PORT} est déjà utilisé.` : erreur);
        process.exit(1);
    }
    console.log(`Backend GoFood prêt : http://localhost:${PORT}`);
});
