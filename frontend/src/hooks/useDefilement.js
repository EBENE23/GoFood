import { useEffect, useRef } from 'react';

// Écrit la position de lecture en CSS, sans nouveau rendu React :
// --progression (0 à 1) sur la barre, et la classe « defile » sur <html> hors du haut de page
export function useDefilement() {
    const ref = useRef(null);

    useEffect(() => {
        const page = document.documentElement;
        let image = 0;
        const dessiner = () => {
            image = 0;
            const max = page.scrollHeight - window.innerHeight;
            ref.current?.style.setProperty('--progression', max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
            page.classList.toggle('defile', window.scrollY > 40);
        };
        const demander = () => { image ||= requestAnimationFrame(dessiner); };
        dessiner();
        window.addEventListener('scroll', demander, { passive: true });
        window.addEventListener('resize', demander);
        return () => {
            cancelAnimationFrame(image);
            window.removeEventListener('scroll', demander);
            window.removeEventListener('resize', demander);
        };
    }, []);

    return ref;
}
