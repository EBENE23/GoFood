import Revele from './Revele.jsx';
import Titre from './Titre.jsx';

const CARTES = [
    ['Un menu à portée de main', 'Parcourez nos spécialités, découvrez les ingrédients et choisissez votre plat préféré.'],
    ['Commande en quelques clics', 'Ajoutez vos plats au panier et validez votre commande, sans vous déplacer.'],
    ["La chaleur jusqu'à chez vous", 'Profitez de plats cuisinés avec soin et livrés pour être dégustés bien chauds.'],
];

export default function Fonctionnalites() {
    return (
        <section className="section" id="fonctionnalites">
            <Titre surtitre="SIMPLE ET SAVOUREUX" texte="Les bons plats et un service pratique, du choix jusqu'à la livraison.">Tout le plaisir, <span>sans attendre.</span></Titre>
            <div className="fonctionnalites_cartes">
                {CARTES.map(([titre, texte], i) => (
                    <Revele as="article" rang={i} className="fonctionnalite_carte" key={titre}>
                        <span className="numero_carte" aria-hidden="true">0{i + 1}</span>
                        <h3>{titre}</h3>
                        <p>{texte}</p>
                    </Revele>
                ))}
            </div>
        </section>
    );
}
