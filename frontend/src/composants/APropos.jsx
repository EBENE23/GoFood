import Revele from './Revele.jsx';

const POINTS = ['Recettes traditionnelles revisitées', 'Produits frais sélectionnés chaque jour', 'Une équipe accueillante et attentionnée'];

export default function APropos() {
    return (
        <section className="section apropos_section" id="a-propos">
            <div className="apropos_images">
                <Revele effet="photo" className="apropos_principale"><img src="/images/cheffe.png" alt="Notre cheffe préparant des plantains" loading="lazy" width="586" height="902" /></Revele>
                <Revele effet="photo" rang={3} className="apropos_secondaire"><img src="/images/serveur.jpg" alt="Un serveur GoFood apportant un plat" loading="lazy" width="679" height="452" /></Revele>
            </div>
            <div className="apropos_texte">
                <Revele>
                    <p className="surtitre">NOTRE HISTOIRE</p>
                    <h2>Une cuisine <span>du cœur</span>, servie avec le sourire.</h2>
                    <p>Chez GoFood, chaque plat raconte le Cameroun. Nos cuisiniers travaillent les produits frais du marché d'Odza pour retrouver le goût des recettes de famille : le ndolé du dimanche, le poisson braisé du soir, le koki partagé entre amis.</p>
                    <p>En salle comme à la livraison, notre équipe veille à ce que votre repas arrive comme il est sorti de la cuisine : chaud, généreux et préparé avec soin.</p>
                </Revele>
                <ul className="apropos_points">
                    {POINTS.map((point, i) => <Revele as="li" rang={i} key={point}>{point}</Revele>)}
                </ul>
            </div>
        </section>
    );
}
