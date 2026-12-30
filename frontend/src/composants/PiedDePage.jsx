import { TELEPHONE } from '../api.js';

export default function PiedDePage() {
    return (
        <footer>
            <p className="paillasson">À bientôt chez GoFood</p>
            <div className="footer_principal">
                <img src="/images/gofood-logo.png" alt="GoFood, le goût authentique de la cuisson" width="508" height="186" loading="lazy" />
                <nav aria-label="Liens du pied de page">
                    <a href="#menu">Menu</a><a href="#a-propos">Cuisine</a><a href="#livraison">Livraison</a><a href="#contact">Contact</a>
                </nav>
                <div><span>Adresse</span><p>Yaoundé, Petit marché d'Odza</p></div>
                <div><span>Téléphone</span><a href={TELEPHONE.lien}>{TELEPHONE.texte}</a></div>
            </div>
            <div className="footer_bas">
                <p>© {new Date().getFullYear()} GoFood. Tous droits réservés.</p>
                <a href="#accueil">Retour à l'entrée</a>
            </div>
        </footer>
    );
}
