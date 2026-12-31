import { useEffect, useState } from 'react';
import { api } from '../api.js';
import carte from '../carte.json';

// Le site fonctionne seul : plats de carte.json, commandes par WhatsApp, pas de comptes.
// « npm run dev:complet » (mode « backend » de Vite) réactive le backend et les comptes ;
// s'il ne répond pas, on garde la carte livrée avec le site.
const BACKEND = import.meta.env.MODE === 'backend';

// serveur : null (on ne sait pas encore), true ou false
export function useCarte() {
    const [etat, setEtat] = useState(BACKEND ? { plats: null, serveur: null } : { plats: carte, serveur: false });

    useEffect(() => {
        if (!BACKEND) return;
        let minuteur;
        let arrete = false;
        const charger = essais => api.plats().then(
            plats => !arrete && setEtat({ plats, serveur: true }),
            erreur => {
                if (arrete) return;
                setEtat({ plats: carte, serveur: false });
                // 404 : pas de backend ici (Vercel). Sinon il démarre peut-être : on réessaie
                if (erreur.statut !== 404 && essais > 0) minuteur = setTimeout(() => charger(essais - 1), 4000);
            },
        );
        charger(8);
        return () => { arrete = true; clearTimeout(minuteur); };
    }, []);

    return etat;
}
