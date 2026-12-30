import { TELEPHONE } from '../infos.js';
import Compteur from './Compteur.jsx';
import Revele from './Revele.jsx';
import Vapeur from './Vapeur.jsx';

const ATOUTS = [
    [<><Compteur valeur={100} /> %</>, 'Fait maison'],
    [<Compteur valeur={6} />, 'Spécialités du terroir'],
    ['Frais', 'Ingrédients du marché'],
    ['Chaud', "Livré jusqu'à votre porte"],
];

export default function Accueil() {
    return (
        <section className="section_accueil" id="accueil">
            <div className="accueil">
                <div className="accueil_photo"><img src="/images/eru.avif" alt="" fetchPriority="high" /><Vapeur /></div>
                <div className="hero_contenu">
                    <p className="surtitre">LA SAVEUR DU FEU</p>
                    <h1>
                        <span className="ligne"><span>Le goût authentique </span></span>
                        <span className="ligne"><span>de la <em>cuisson</em>.</span></span>
                    </h1>
                    <p className="description">Des recettes généreuses, des ingrédients frais et toute la chaleur d'un repas partagé, préparés à Yaoundé et livrés chez vous.</p>
                    <div className="hero_actions">
                        <a href="#menu" className="bouton bouton_rouge bouton_grand">Découvrir notre menu <span className="fleche" aria-hidden="true">→</span></a>
                        <a href={TELEPHONE.lien} className="bouton bouton_contour bouton_grand">Appeler pour commander</a>
                    </div>
                </div>
            </div>
            <ul className="atouts">
                {ATOUTS.map(([titre, texte], i) => <Revele as="li" rang={i} key={texte}><strong>{titre}</strong><span>{texte}</span></Revele>)}
            </ul>
        </section>
    );
}
