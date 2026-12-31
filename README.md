# GoFood

Site vitrine du restaurant GoFood (Yaoundé), avec commande par WhatsApp.

- `frontend/` : le site, en React (Vite). C'est lui qui tourne sur la machine et sur Vercel.
- `backend/` : en réserve, non utilisé pour le moment (comptes, commandes enregistrées)

Il faut Node.js 22.13 ou plus récent.

## Lancer le site

```
npm run installer
npm run dev
```

Le site s'ouvre sur http://localhost:5180. Vercel publie la même version à chaque envoi sur la branche `main`.

## Modifier la carte, les coordonnées et les photos

Les plats et leurs prix sont dans `frontend/src/carte.json`.

Le reste est dans `frontend/src/infos.js` : téléphone, WhatsApp, e-mail, liens Instagram, Facebook et TikTok, et plats de l'assiette animée.

# Backend (en réserve)

```
npm run dev:complet
```

Le site retrouve alors les comptes et les commandes enregistrées, avec l'API sur http://localhost:4000 et une base SQLite dans `backend/data` (jamais envoyée sur GitHub). Pour tout servir avec Express : `npm run build:complet` puis `npm start`.

Lire les commandes et messages reçus : `npm run voir --prefix backend`

Pour le mettre en ligne un jour, le backend accepte aussi PostgreSQL (`DATABASE_URL`) et `backend/src/vercel.js` est son entrée pour Vercel.

## API

| Méthode | Adresse | Rôle |
| --- | --- | --- |
| GET | `/api/plats` | La carte |
| POST | `/api/commandes` | Passer une commande (total calculé par le serveur) |
| GET | `/api/commandes` | Ses propres commandes (connecté) |
| POST | `/api/messages` | Écrire au restaurant |
| GET | `/api/compte` | La personne connectée, ou `null` |
| POST | `/api/compte/inscription`, `/connexion`, `/deconnexion` | Gestion du compte |

Tests de l'API : `npm test --prefix backend`
