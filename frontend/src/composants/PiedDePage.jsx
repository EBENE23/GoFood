import { EMAIL, RESEAUX, TELEPHONE, WHATSAPP } from '../infos.js';
import { Marque } from './Icones.jsx';

const LIENS = [
    ['whatsapp', 'WhatsApp', WHATSAPP],
    ['instagram', 'Instagram', RESEAUX.instagram],
    ['facebook', 'Facebook', RESEAUX.facebook],
    ['tiktok', 'TikTok', RESEAUX.tiktok],
];

export default function PiedDePage() {
    return (
        <footer>
            <div className="footer_principal">
                <img src="/images/gofood-logo.png" alt="GoFood, le goût authentique de la cuisson" width="508" height="186" loading="lazy" />
                <nav className="footer_liens" aria-label="Liens du pied de page">
                    <a href="#accueil">Accueil</a><a href="#menu">Menu</a><a href="#a-propos">À propos</a><a href="#contact">Contact</a>
                </nav>
                <div className="footer_coordonnees">
                    <div><span>Adresse</span><p>Yaoundé, Petit marché d'Odza</p></div>
                    <div><span>Téléphone</span><a href={TELEPHONE.lien}>{TELEPHONE.texte}</a></div>
                    <div><span>E-mail</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
                </div>
            </div>
            <div className="footer_bas">
                <p>© {new Date().getFullYear()} GoFood. Tous droits réservés.</p>
                <ul className="reseaux" aria-label="Nous suivre">
                    {LIENS.map(([id, nom, lien]) => (
                        <li key={id}>{lien
                            ? <a className={id} href={lien} target="_blank" rel="noopener" aria-label={nom}><Marque nom={id} /></a>
                            : <span className={id} role="img" aria-label={nom}><Marque nom={id} /></span>}</li>
                    ))}
                </ul>
                <a href="#accueil">Retour en haut ↑</a>
            </div>
        </footer>
    );
}
