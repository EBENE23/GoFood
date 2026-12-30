import { useEffect, useState } from 'react';
import { useApparition } from '../hooks/useApparition.js';

// Compte de 0 jusqu'à la valeur quand le chiffre arrive à l'écran
export default function Compteur({ valeur }) {
    const [ref, vu] = useApparition();
    const [nombre, setNombre] = useState(valeur);

    useEffect(() => {
        if (!vu || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const debut = performance.now();
        let image = requestAnimationFrame(function etape(maintenant) {
            const t = Math.min(1, Math.max(0, (maintenant - debut) / 1200));
            setNombre(Math.round(valeur * (1 - (1 - t) ** 3)));
            if (t < 1) image = requestAnimationFrame(etape);
        });
        return () => { cancelAnimationFrame(image); setNombre(valeur); };
    }, [vu, valeur]);

    return <span ref={ref}>{nombre}</span>;
}
