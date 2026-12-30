import { useEffect } from 'react';

const borner = v => Math.min(1, Math.max(0, v));

// La visite : au défilement, la porte s'ouvre puis on avance dans la salle.
// Les valeurs sont écrites en variables CSS, sans nouveau rendu React, pour rester fluide.
export function useVisite(entree, scene, facade) {
    useEffect(() => {
        const reduit = window.matchMedia('(prefers-reduced-motion: reduce)');
        const racine = document.documentElement;
        let image = 0;

        function dessiner() {
            image = 0;
            racine.classList.toggle('visite', !reduit.matches);
            const y = window.scrollY;
            const max = racine.scrollHeight - window.innerHeight;
            racine.style.setProperty('--progression', max > 0 ? borner(y / max) : 0);
            const p = reduit.matches ? 0 : borner(y / Math.max(1, entree.current.offsetHeight - window.innerHeight));
            const marche = borner((p - 0.2) / 0.55);
            const s = scene.current;
            s.style.setProperty('--ouverture', borner(p / 0.4));
            s.style.setProperty('--zoom', 1 + marche * marche * 4.5);
            s.style.setProperty('--facade', 1 - borner((p - 0.62) / 0.13));
            s.style.setProperty('--recul', 0.86 + 0.14 * marche);
            s.style.setProperty('--texte', borner((p - 0.62) / 0.2));
            s.classList.toggle('dedans', p >= 0.75 && y < entree.current.offsetHeight);
            facade.current.inert = p > 0.6;
            facade.current.style.visibility = p >= 0.75 ? 'hidden' : '';
        }
        const demander = () => { image ||= requestAnimationFrame(dessiner); };

        dessiner();
        window.addEventListener('scroll', demander, { passive: true });
        window.addEventListener('resize', demander);
        reduit.addEventListener('change', demander);
        return () => {
            cancelAnimationFrame(image);
            window.removeEventListener('scroll', demander);
            window.removeEventListener('resize', demander);
            reduit.removeEventListener('change', demander);
        };
    }, [entree, scene, facade]);
}
