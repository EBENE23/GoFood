import { DATABASE_URL } from './config.js';

// En ligne : PostgreSQL (DATABASE_URL). Sur la machine : un fichier SQLite.
// Les deux donnent les mêmes fonctions :
//   lire(sql, ...valeurs)               les lignes trouvées ; les valeurs remplacent les « ? »
//   ajouterCommande(commande, details)  la commande et ses plats, ou rien du tout
//   cleSecrete()                        la clé qui signe les sessions
export const { lire, ajouterCommande, cleSecrete } = DATABASE_URL
    ? await import('./bases/postgres.js')
    : await import('./bases/sqlite.js');
