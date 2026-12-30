import { useApparition } from '../hooks/useApparition.js';
import Panneau from './Panneau.jsx';

const ETAPES = [
    ['Vous choisissez', 'Parcourez nos spécialités et ajoutez vos plats préférés à l\'addition.'],
    ['Vous commandez', 'Livraison ou retrait sur place : validez en quelques clics, sans vous déplacer.'],
    ['Vous dégustez', 'Profitez de plats cuisinés avec soin et livrés pour être dégustés bien chauds.'],
];

export default function Cuisine() {
    const [ref, vu] = useApparition();
    return (
        <section className="piece cuisine" id="a-propos">
            <Panneau>La cuisine</Panneau>
            <div className="contenu">
                <div className="passe">
                    <figure className="passe_plat">
                        <img src="/images/cheffe.png" alt="Notre cheffe préparant des plantains" loading="lazy" width="586" height="902" />
                        <i aria-hidden="true" /><i aria-hidden="true" />
                    </figure>
                    <div className="cuisine_texte">
                        <h2>Une cuisine du cœur, servie avec le sourire</h2>
                        <p>Chez GoFood, chaque plat raconte le Cameroun. Nos cuisiniers travaillent les produits frais du marché d'Odza pour retrouver le goût des recettes de famille : le ndolé du dimanche, le poisson braisé du soir, le koki partagé entre amis.</p>
                        <p>En salle comme à la livraison, notre équipe veille à ce que votre repas arrive comme il est sorti de la cuisine : chaud, généreux et préparé avec soin.</p>
                    </div>
                    <img className="service" src="/images/serveur.jpg" alt="Un serveur GoFood apportant un plat" loading="lazy" width="679" height="452" />
                </div>
                <h3 className="commandes_titre">Votre commande, étape par étape</h3>
                <ol ref={ref} className={`tickets ${vu ? 'vu' : ''}`}>
                    {ETAPES.map(([titre, texte]) => <li key={titre}><h4>{titre}</h4><p>{texte}</p></li>)}
                </ol>
            </div>
        </section>
    );
}
