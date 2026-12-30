import { useRef } from 'react';
import { TELEPHONE } from '../api.js';
import { useVisite } from '../hooks/useVisite.js';
import { DecorFacade, DecorSalle, Vantail } from './Decors.jsx';

export default function Entree() {
    const entree = useRef(null);
    const scene = useRef(null);
    const facade = useRef(null);
    useVisite(entree, scene, facade);

    return (
        <section className="entree_resto" id="accueil" ref={entree}>
            <span className="ancre" id="salle" />
            <div className="scene" ref={scene}>
                {/* La salle, visible derrière les portes */}
                <div className="salle">
                    <DecorSalle />
                    <div className="salle_texte">
                        <h1>Le goût authentique de la cuisson</h1>
                        <p>Entrez, installez-vous. Des recettes généreuses, des ingrédients frais et la chaleur d'un repas partagé à Yaoundé.</p>
                        <div className="actions">
                            <a href="#menu" className="bouton bouton_jaune">Voir la carte</a>
                            <a href={TELEPHONE.lien} className="bouton bouton_clair">Appeler pour commander</a>
                        </div>
                    </div>
                </div>
                {/* La façade : le mur est percé à l'endroit de la porte */}
                <div className="facade" ref={facade}>
                    <div className="decor">
                        <DecorFacade />
                        <img className="enseigne" src="/images/gofood-logo-mark.png" alt="GoFood" width="486" height="136" />
                        <div className="porte" aria-hidden="true">
                            <div className="vantail gauche"><Vantail poignee={150} /></div>
                            <div className="vantail droite"><Vantail poignee={12} /></div>
                        </div>
                    </div>
                    <div className="seuil">
                        <a href="#salle" className="bouton bouton_jaune">Pousser la porte</a>
                        <a href="#menu" className="lien_direct">Aller directement à la carte</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
