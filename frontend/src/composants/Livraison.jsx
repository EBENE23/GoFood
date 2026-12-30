import { TELEPHONE } from '../infos.js';
import Revele from './Revele.jsx';

export default function Livraison() {
    return (
        <section className="section livraison_section" id="livraison">
            <Revele className="livraison_texte">
                <p className="surtitre">LIVRAISON</p>
                <h2>Votre plat préféré, <span>livré chez vous.</span></h2>
                <p>Passez commande en ligne ou par téléphone : nous préparons votre plat à la minute et nous vous le livrons partout à Yaoundé.</p>
                <a href={TELEPHONE.lien} className="bouton bouton_jaune bouton_grand">{TELEPHONE.texte}</a>
            </Revele>
            <Revele rang={2} className="livraison_image"><img src="/images/livraison.jpg" alt="Illustration d'un livreur à scooter" loading="lazy" width="577" height="530" /></Revele>
        </section>
    );
}
