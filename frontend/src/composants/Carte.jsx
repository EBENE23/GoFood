import { enFcfa } from '../api.js';
import Commander from './Commander.jsx';
import Revele from './Revele.jsx';
import Titre from './Titre.jsx';

function Plat({ plat, serveur, rang, quantite, changer }) {
    return (
        <Revele as="li" rang={rang} className="plat_carte">
            <div className="plat_image">
                <img src={plat.image} alt={plat.alt} loading="lazy" />
                {plat.etiquette && <span className="plat_badge">{plat.etiquette}</span>}
            </div>
            <div className="plat_details">
                <div className="plat_nom_prix"><h3>{plat.nom}</h3><span>{enFcfa(plat.prix)}</span></div>
                <p>{plat.description}</p>
                <Commander plat={plat} serveur={serveur} quantite={quantite} changer={changer} />
            </div>
        </Revele>
    );
}

export default function Carte({ plats, serveur, quantites, changer, nombre, ouvrirPanier }) {
    return (
        <section className="section" id="menu">
            <Titre surtitre="FAIT AVEC PASSION" texte="Des recettes généreuses, préparées avec des ingrédients frais.">Nos plats <span>à savourer</span></Titre>
            <ul className="plats_grille" aria-busy={!plats}>
                {plats
                    ? plats.map((plat, i) => <Plat key={plat.id} plat={plat} serveur={serveur} rang={i % 3} quantite={quantites[plat.id]} changer={changer} />)
                    : Array.from({ length: 6 }, (_, i) => <li key={i} className="plat_carte attente" aria-hidden="true" />)}
            </ul>
            {serveur && nombre > 0 && <button type="button" className="bouton bouton_jaune bouton_grand voir_panier" onClick={ouvrirPanier}>Voir mon panier ({nombre})</button>}
        </section>
    );
}
