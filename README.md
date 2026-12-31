# GoFood

Site vitrine du restaurant GoFood (Yaoundé), avec commande en ligne.

- `frontend/` : le site, en React (Vite)
- `backend/` : l'API, en Express, avec une base SQLite

Il faut Node.js 22.13 ou plus récent.

## Lancer le projet

```
npm run installer
npm run dev
```

Le site s'ouvre sur http://localhost:5180 et l'API tourne sur http://localhost:4000.

## Mettre en production

```
npm run build
npm start
```

Express sert alors le site compilé et l'API ensemble, sur http://localhost:4000.
Copiez `backend/.env.example` en `backend/.env` pour changer le port ou activer le mode production (HTTPS).

## Commandes et messages reçus

```
npm run voir --prefix backend
```

Les données sont dans `backend/data/gofood.db`. Ce dossier n'est pas envoyé sur GitHub.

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

## Site en ligne sans backend (Vercel)

Vercel ne publie que le site. Sans backend, la carte vient de `frontend/src/carte.json`, le panier envoie la commande complète par WhatsApp, et les comptes sont masqués.

## Modifier la carte, les coordonnées et les photos

Les plats et leurs prix sont dans `frontend/src/carte.json`. Un plat déjà enregistré dans la base locale n'est pas mis à jour : modifiez-le aussi dans `backend/data/gofood.db`.

Le reste est dans `frontend/src/infos.js` : téléphone, WhatsApp, e-mail, liens Instagram, Facebook et TikTok, et plats de l'assiette animée.
