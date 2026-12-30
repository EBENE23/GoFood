import { useEffect, useState } from 'react';

const PIECES = [['accueil', 'Entrée'], ['menu', 'Menu'], ['a-propos', 'Cuisine'], ['livraison', 'Livraison'], ['contact', 'Contact']];

export default function EnTete({ nombre, utilisateur, ouvrir }) {
    const [deplie, setDeplie] = useState(false);
    const [actif, setActif] = useState('accueil');

    // Surligne la pièce où l'on se trouve
    useEffect(() => {
        const observateur = new IntersectionObserver(
            entrees => entrees.forEach(e => e.isIntersecting && setActif(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' },
        );
        PIECES.forEach(([id]) => observateur.observe(document.getElementById(id)));
        return () => observateur.disconnect();
    }, []);

    useEffect(() => {
        if (!deplie) return;
        const echap = e => e.key === 'Escape' && setDeplie(false);
        window.addEventListener('keydown', echap);
        return () => window.removeEventListener('keydown', echap);
    }, [deplie]);

    const aller = panneau => { setDeplie(false); ouvrir(panneau); };

    return (
        <header className="entete" id="haut">
            <a className="logo" href="#accueil" aria-label="GoFood, retour à l'entrée">
                <img src="/images/gofood-logo-mark.png" alt="" width="486" height="136" />
            </a>
            <nav className={`onglet ${deplie ? 'ouvert' : ''}`} id="navigation" aria-label="Navigation principale">
                <ul className="pieces_liens">
                    {PIECES.map(([id, nom]) => (
                        <li key={id}><a href={`#${id}`} aria-current={actif === id ? 'location' : undefined} onClick={() => setDeplie(false)}>{nom}</a></li>
                    ))}
                </ul>
                <div className="compte_boutons">
                    {utilisateur
                        ? <button type="button" className="bouton bouton_sombre" onClick={() => aller('connexion')}><span className="tronque">{utilisateur.nom}</span></button>
                        : <>
                            <button type="button" className="bouton bouton_sombre" onClick={() => aller('connexion')}>Connexion</button>
                            <button type="button" className="bouton bouton_rouge" onClick={() => aller('inscription')}>S'inscrire</button>
                        </>}
                </div>
            </nav>
            <button type="button" className="bouton bouton_jaune addition_bouton" onClick={() => aller('addition')}>
                Addition <span className="pastille" key={nombre}>{nombre}</span>
            </button>
            <button type="button" className="menu_bouton" aria-label={deplie ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={deplie} aria-controls="navigation" onClick={() => setDeplie(!deplie)}>
                <span /><span /><span />
            </button>
            <div className="progression" aria-hidden="true" />
        </header>
    );
}
