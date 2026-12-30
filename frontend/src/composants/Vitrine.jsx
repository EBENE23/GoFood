import { useEffect, useRef, useState } from 'react';
import { enFcfa } from '../api.js';
import { VEDETTES } from '../infos.js';
import { Icone } from './Icones.jsx';
import Quantite from './Quantite.jsx';
import Revele from './Revele.jsx';
import Vapeur from './Vapeur.jsx';

const DUREE = 5500;

// Une grande assiette où les plats se succèdent. Le défilement s'arrête au survol, au clavier,
// hors de l'écran, avec le bouton pause ou si l'appareil demande moins d'animations.
export default function Vitrine({ plats, quantites, changer }) {
    const ref = useRef(null);
    const [rang, setRang] = useState(0);
    const [lecture, setLecture] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [occupe, setOccupe] = useState(false);
    const [visible, setVisible] = useState(false);
    const vedette = VEDETTES[rang];
    const plat = plats?.find(p => p.id === vedette.id);

    useEffect(() => {
        const observateur = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: .3 });
        observateur.observe(ref.current);
        return () => observateur.disconnect();
    }, []);

    useEffect(() => {
        if (!lecture || occupe || !visible) return;
        const minuteur = setTimeout(() => setRang((rang + 1) % VEDETTES.length), DUREE);
        return () => clearTimeout(minuteur);
    }, [rang, lecture, occupe, visible]);

    return (
        <section ref={ref} className={`section vitrine ${lecture && visible ? '' : 'en_pause'}`} aria-label="Nos plats en vedette"
            onPointerEnter={e => e.pointerType === 'mouse' && setOccupe(true)} onPointerLeave={() => setOccupe(false)}
            onFocus={e => e.target.matches(':focus-visible') && setOccupe(true)} onBlur={() => setOccupe(false)}>
            <Revele className="vitrine_plat">
                <Vapeur />
                <div className="vitrine_assiette">
                    {VEDETTES.map((v, i) => <img key={v.id} src={v.image} alt={v.nom} aria-hidden={i !== rang} className={i === rang ? 'actif' : ''} />)}
                </div>
                <button type="button" className="vitrine_pause" aria-label={lecture ? 'Arrêter le défilement des plats' : 'Relancer le défilement des plats'} onClick={() => setLecture(!lecture)}>
                    <Icone nom={lecture ? 'pause' : 'lecture'} />
                </button>
            </Revele>
            <Revele rang={1} className="vitrine_texte">
                <p className="surtitre">ÇA SENT BON</p>
                <div className="vitrine_infos" key={vedette.id}>
                    <h2>{vedette.nom}</h2>
                    <p>{vedette.texte}</p>
                    <strong>{plat && enFcfa(plat.prix)}</strong>
                </div>
                <div className="vitrine_action">
                    {!plat ? <a href="#menu" className="bouton bouton_rouge bouton_grand">Voir le menu</a>
                        : quantites[plat.id] ? <Quantite nom={plat.nom} quantite={quantites[plat.id]} changer={ecart => changer(plat.id, ecart)} />
                        : <button type="button" className="bouton bouton_rouge bouton_grand" aria-label={`Ajouter ${plat.nom} au panier`} onClick={() => changer(plat.id, 1)}>Ajouter au panier</button>}
                </div>
                <ul className="vitrine_choix">
                    {VEDETTES.map((v, i) => (
                        <li key={v.id}><button type="button" aria-label={`Voir ${v.nom}`} aria-pressed={i === rang} onClick={() => { setRang(i); setLecture(false); }}><img src={v.image} alt="" /></button></li>
                    ))}
                </ul>
            </Revele>
        </section>
    );
}
