import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const LIENS = [['accueil', 'Accueil'], ['menu', 'Menu'], ['a-propos', 'À propos'], ['contact', 'Contact']];

// Les onglets, avec un fond qui glisse jusqu'à la section en cours
export default function Onglets({ auClic }) {
    const [actif, setActif] = useState('accueil');
    const liste = useRef(null);
    const fond = useRef(null);
    const trajet = useRef(0); // minuteur en cours tant que la page défile vers l'onglet cliqué

    const reperer = useCallback(() => {
        if (trajet.current) return;
        // la dernière section dont le début a dépassé le milieu de l'écran
        const courant = LIENS.findLast(([id]) => document.getElementById(id).getBoundingClientRect().top <= innerHeight / 2);
        setActif((courant ?? LIENS[0])[0]);
    }, []);

    useEffect(() => {
        const observateur = new IntersectionObserver(reperer, { rootMargin: '-45% 0px -50% 0px' });
        LIENS.forEach(([id]) => observateur.observe(document.getElementById(id)));
        const arrivee = () => { clearTimeout(trajet.current); trajet.current = 0; reperer(); };
        window.addEventListener('scrollend', arrivee);
        return () => {
            observateur.disconnect();
            clearTimeout(trajet.current);
            window.removeEventListener('scrollend', arrivee);
        };
    }, [reperer]);

    // Pose le fond sous l'onglet actif ; la transition CSS fait le glissement
    const poser = useCallback(() => {
        const lien = liste.current.querySelector('[aria-current]');
        const { style, offsetWidth } = fond.current;
        const premiere = !offsetWidth;
        if (premiere) style.transition = 'none';
        style.width = `${lien.offsetWidth}px`;
        style.height = `${lien.offsetHeight}px`;
        style.transform = `translate(${lien.offsetLeft}px, ${lien.offsetTop}px)`;
        if (premiere) { fond.current.getBoundingClientRect(); style.transition = ''; }
    }, []);

    useLayoutEffect(poser, [actif, poser]);
    useEffect(() => {
        const observateur = new ResizeObserver(poser); // police chargée, écran redimensionné, menu ouvert
        observateur.observe(liste.current);
        return () => observateur.disconnect();
    }, [poser]);

    function aller(id) {
        // Le fond va droit à l'onglet cliqué, sans s'arrêter sur ceux que la page traverse
        clearTimeout(trajet.current);
        trajet.current = setTimeout(() => { trajet.current = 0; reperer(); }, 2000);
        setActif(id);
        auClic();
    }

    return (
        <ul className="liens" ref={liste}>
            <li className="liens_fond" ref={fond} aria-hidden="true" />
            {LIENS.map(([id, nom]) => (
                <li key={id}><a href={`#${id}`} aria-current={actif === id ? 'location' : undefined} onClick={() => aller(id)}>{nom}</a></li>
            ))}
        </ul>
    );
}
