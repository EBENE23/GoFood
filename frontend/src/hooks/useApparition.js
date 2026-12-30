import { useEffect, useRef, useState } from 'react';

// Passe à true la première fois que l'élément entre à l'écran
export function useApparition(seuil = 0.15) {
    const ref = useRef(null);
    const [vu, setVu] = useState(false);

    useEffect(() => {
        const observateur = new IntersectionObserver(([entree]) => {
            if (entree.isIntersecting) { setVu(true); observateur.disconnect(); }
        }, { threshold: seuil, rootMargin: '100000px 0px 0px' }); // ce qui est déjà dépassé compte aussi comme vu
        observateur.observe(ref.current);
        return () => observateur.disconnect();
    }, [seuil]);

    return [ref, vu];
}
