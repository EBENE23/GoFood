import { useEffect, useState } from 'react';
import { useDefilement } from '../hooks/useDefilement.js';
import { EMAIL, TELEPHONE, WHATSAPP } from '../infos.js';
import { Icone, Marque } from './Icones.jsx';

const LIENS = [['accueil', 'Accueil'], ['menu', 'Menu'], ['a-propos', 'À propos'], ['contact', 'Contact']];

export default function EnTete({ serveur, nombre, utilisateur, ouvrir }) {
    const [deplie, setDeplie] = useState(false);
    const [actif, setActif] = useState('accueil');
    const barre = useDefilement();

    // Surligne la section où l'on se trouve
    useEffect(() => {
        const sections = LIENS.map(([id]) => document.getElementById(id));
        const observateur = new IntersectionObserver(() => {
            // la dernière section dont le début a dépassé le milieu de l'écran
            const courante = sections.findLast(s => s.getBoundingClientRect().top <= innerHeight / 2);
            setActif((courante ?? sections[0]).id);
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(s => observateur.observe(s));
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
        <>
        <div className="progression" ref={barre} aria-hidden="true" />
        <header className="entete" id="haut">
            <a className="logo" href="#accueil" aria-label="GoFood, retour à l'accueil">
                <img src="/images/gofood-logo-mark.png" alt="" width="486" height="136" />
            </a>
            <div className="coordonnees">
                <a href={WHATSAPP} target="_blank" rel="noopener" aria-label={`Écrire sur WhatsApp au ${TELEPHONE.texte}`}><span className="rond_whatsapp"><Marque nom="whatsapp" /></span>{TELEPHONE.texte}</a>
                <a href={`mailto:${EMAIL}`}><Icone nom="email" />{EMAIL}</a>
            </div>
            <nav className={`onglet ${deplie ? 'ouvert' : ''}`} id="navigation" aria-label="Navigation principale">
                <ul className="liens">
                    {LIENS.map(([id, nom]) => (
                        <li key={id}><a href={`#${id}`} aria-current={actif === id ? 'location' : undefined} onClick={() => setDeplie(false)}>{nom}</a></li>
                    ))}
                </ul>
                {serveur !== false && <div className={`compte_boutons ${serveur ? '' : 'invisible'}`}>
                    {utilisateur
                        ? <button type="button" className="bouton bouton_contour" onClick={() => aller('connexion')}><Icone nom="personne" /><span className="tronque">{utilisateur.nom}</span></button>
                        : <>
                            <button type="button" className="bouton bouton_contour" onClick={() => aller('connexion')}><Icone nom="personne" />Connexion</button>
                            <button type="button" className="bouton bouton_rouge" onClick={() => aller('inscription')}>S'inscrire</button>
                        </>}
                </div>}
            </nav>
            {serveur !== false && <button type="button" className={`bouton bouton_jaune panier_bouton ${serveur ? '' : 'invisible'}`} aria-label={`Panier, ${nombre} article${nombre > 1 ? 's' : ''}`} onClick={() => aller('panier')}>
                <Icone nom="panier" /><span className="panier_mot">Panier</span> <span className="pastille" key={nombre}>{nombre}</span>
            </button>}
            <button type="button" className="menu_bouton" aria-label={deplie ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={deplie} aria-controls="navigation" onClick={() => setDeplie(!deplie)}>
                <span /><span /><span />
            </button>
        </header>
        </>
    );
}
