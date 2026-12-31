import { useEffect, useState } from 'react';
import { useDefilement } from '../hooks/useDefilement.js';
import { EMAIL, TELEPHONE, WHATSAPP } from '../infos.js';
import { Icone, Marque } from './Icones.jsx';
import Onglets from './Onglets.jsx';

export default function EnTete({ serveur, utilisateur, ouvrir }) {
    const [deplie, setDeplie] = useState(false);
    const barre = useDefilement();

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
                <Onglets auClic={() => setDeplie(false)} />
                {serveur !== false && <div className={`compte_boutons ${serveur ? '' : 'invisible'}`}>
                    {utilisateur
                        ? <button type="button" className="bouton bouton_contour" onClick={() => aller('connexion')}><Icone nom="personne" /><span className="tronque">{utilisateur.nom}</span></button>
                        : <>
                            <button type="button" className="bouton bouton_contour" onClick={() => aller('connexion')}><Icone nom="personne" />Connexion</button>
                            <button type="button" className="bouton bouton_rouge" onClick={() => aller('inscription')}>S'inscrire</button>
                        </>}
                </div>}
            </nav>
            <button type="button" className="menu_bouton" aria-label={deplie ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={deplie} aria-controls="navigation" onClick={() => setDeplie(!deplie)}>
                <span /><span /><span />
            </button>
        </header>
        </>
    );
}
