import { TELEPHONE } from '../api.js';
import Panneau from './Panneau.jsx';

export default function Comptoir() {
    return (
        <section className="piece comptoir" id="livraison">
            <Panneau>Le comptoir</Panneau>
            <div className="contenu">
                <div className="comptoir_texte">
                    <h2>Votre plat préféré, livré chez vous</h2>
                    <p>Passez commande en ligne ou par téléphone : nous préparons votre plat à la minute et nous vous le livrons partout à Yaoundé.</p>
                    <a href={TELEPHONE.lien} className="telephone">{TELEPHONE.texte}</a>
                    <a href="#menu" className="bouton bouton_clair">Composer ma commande</a>
                </div>
                <div className="affiche"><img src="/images/livraison.jpg" alt="Illustration d'un livreur à scooter" loading="lazy" width="577" height="530" /></div>
            </div>
            <div className="plan_comptoir" aria-hidden="true" />
        </section>
    );
}
