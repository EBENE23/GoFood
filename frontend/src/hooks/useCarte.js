import { useEffect, useState } from 'react';
import { api } from '../api.js';
import carte from '../carte.json';

// La carte vient du backend. S'il ne répond pas, on affiche celle livrée avec le site.
// serveur : null (on ne sait pas encore), true ou false
export function useCarte() {
    const [etat, setEtat] = useState({ plats: null, serveur: null });

    useEffect(() => {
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
