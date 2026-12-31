import { useEffect, useRef, useState } from 'react';
import { Icone } from './Icones.jsx';

const CLE = 'gofood.place_panier';
const MARGE = 18;
const HAUT = 90; // reste sous la barre de navigation
const TAILLE = 62;
const borner = n => Math.min(1, Math.max(0, n));

function relire() {
    try {
        const { x, y } = JSON.parse(localStorage.getItem(CLE));
        if (Number.isFinite(x) && Number.isFinite(y)) return { x: borner(x), y: borner(y) };
    } catch { /* jamais déplacé */ }
    return { x: 1, y: 1 };
}

// Le panier rond, dans l'angle de l'écran. On le maintient pour le déplacer, on le touche pour l'ouvrir.
// Sa place va de 0 (gauche, haut) à 1 (droite, bas) : elle reste valable si l'écran change de taille.
export default function PanierFlottant({ nombre, ouvrir }) {
    const [place, setPlace] = useState(relire);
    const [saisi, setSaisi] = useState(false);
    const geste = useRef(null);
    const aGlisse = useRef(false);

    useEffect(() => {
        if (saisi) return;
        try { localStorage.setItem(CLE, JSON.stringify(place)); } catch { /* navigation privée */ }
    }, [place, saisi]);

    const course = () => ({
        l: document.documentElement.clientWidth - 2 * MARGE - TAILLE,
        h: window.innerHeight - HAUT - MARGE - TAILLE,
    });

    function saisir(e) {
        aGlisse.current = false;
        if (e.button !== 0) return;
        geste.current = { x: e.clientX, y: e.clientY, place };
        e.currentTarget.setPointerCapture(e.pointerId);
    }

    function deplacer(e) {
        const depart = geste.current;
        if (!depart) return;
        const dx = e.clientX - depart.x;
        const dy = e.clientY - depart.y;
        if (!aGlisse.current && Math.hypot(dx, dy) < 7) return; // simple appui
        aGlisse.current = true;
        setSaisi(true);
        const { l, h } = course();
        setPlace({ x: borner(depart.place.x + dx / l), y: borner(depart.place.y + dy / h) });
    }

    function lacher() {
        geste.current = null;
        setSaisi(false);
    }

    // Au clavier : les flèches déplacent le bouton
    function clavier(e) {
        const pas = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (!pas) return;
        e.preventDefault();
        const { l, h } = course();
        setPlace(p => ({ x: borner(p.x + pas[0] * 24 / l), y: borner(p.y + pas[1] * 24 / h) }));
    }

    const position = (part, debut) => `calc(${debut}px + ${part} * (100% - ${debut + MARGE + TAILLE}px))`;
    return (
        <button type="button" className={`panier_flottant ${saisi ? 'saisi' : ''}`} style={{ left: position(place.x, MARGE), top: position(place.y, HAUT), width: TAILLE, height: TAILLE }}
            aria-label={`Panier, ${nombre} article${nombre > 1 ? 's' : ''}`} title="Maintenez pour déplacer"
            onPointerDown={saisir} onPointerMove={deplacer} onPointerUp={lacher} onPointerCancel={lacher} onKeyDown={clavier}
            onClick={() => { if (!aGlisse.current) ouvrir(); aGlisse.current = false; }}>
            <Icone nom="panier" />
            {nombre > 0 && <span className="pastille" key={nombre}>{nombre}</span>}
        </button>
    );
}
