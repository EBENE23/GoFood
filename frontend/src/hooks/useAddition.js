import { useEffect, useState } from 'react';

const CLE = 'gofood.addition';

function relire() {
    try {
        const garde = JSON.parse(localStorage.getItem(CLE)) ?? {};
        return Object.fromEntries(Object.entries(garde).filter(([, q]) => Number.isInteger(q) && q > 0 && q <= 50));
    } catch {
        return {};
    }
}

// Le panier : { idDuPlat: quantité }, conservé dans le navigateur
export function useAddition() {
    const [quantites, setQuantites] = useState(relire);

    useEffect(() => {
        try { localStorage.setItem(CLE, JSON.stringify(quantites)); } catch { /* navigation privée */ }
    }, [quantites]);

    const changer = (id, ecart) => setQuantites(avant => {
        const quantite = Math.min(50, (avant[id] ?? 0) + ecart);
        const { [id]: _, ...reste } = avant;
        return quantite > 0 ? { ...avant, [id]: quantite } : reste;
    });

    return { quantites, changer, vider: () => setQuantites({}) };
}
