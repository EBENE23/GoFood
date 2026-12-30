import { enFcfa, TELEPHONE } from '../api.js';
import { useApparition } from '../hooks/useApparition.js';
import Panneau from './Panneau.jsx';
import Quantite from './Quantite.jsx';

function Plat({ plat, quantite, changer }) {
    const [ref, vu] = useApparition();
    // Sans plat : couvert dressé sous cloche, en attendant la réponse du backend
    return (
        <li ref={ref} className={`plat ${plat && vu ? 'vu' : ''}`} aria-hidden={!plat}>
            <div className="couvert">
                <svg viewBox="0 0 24 150" aria-hidden="true"><use href="#fourchette" /></svg>
                <div className="assiette">
                    {plat && <img src={plat.image} alt={plat.alt} loading="lazy" />}
                    <span className="cloche" aria-hidden="true" />
                </div>
                <svg viewBox="0 0 24 150" aria-hidden="true"><use href="#couteau" /></svg>
            </div>
            {plat && (
                <div className="plat_texte">
                    {plat.etiquette && <span className="etiquette">{plat.etiquette}</span>}
                    <h3>{plat.nom}</h3>
                    <p>{plat.description}</p>
                    <div className="plat_pied">
                        <strong className="prix">{enFcfa(plat.prix)}</strong>
                        {quantite
                            ? <Quantite nom={plat.nom} quantite={quantite} changer={ecart => changer(plat.id, ecart)} />
                            : <button type="button" className="bouton bouton_rouge" aria-label={`Ajouter ${plat.nom} à l'addition`} onClick={() => changer(plat.id, 1)}>Ajouter</button>}
                    </div>
                </div>
            )}
        </li>
    );
}

export default function Carte({ plats, erreur, recharger, quantites, changer, ouvrirAddition }) {
    const choisi = Object.keys(quantites).length > 0;
    return (
        <section className="piece table_bois" id="menu">
            <Panneau>La table</Panneau>
            <div className="contenu">
                <div className="titre">
                    <h2>Nos plats sont servis</h2>
                    <p>Des recettes généreuses, préparées avec des ingrédients frais. Ajoutez vos assiettes à l'addition, puis commandez.</p>
                </div>
                {erreur ? (
                    <div className="carte_erreur" role="alert">
                        <p>La carte n'a pas pu être chargée. {erreur}</p>
                        <div className="actions">
                            <button type="button" className="bouton bouton_jaune" onClick={recharger}>Réessayer</button>
                            <a className="bouton bouton_clair" href={TELEPHONE.lien}>Commander par téléphone</a>
                        </div>
                    </div>
                ) : (
                    <ul className="plats" aria-busy={!plats}>
                        {(plats ?? Array(6).fill(null)).map((plat, i) => (
                            <Plat key={i} plat={plat} quantite={plat ? quantites[plat.id] : 0} changer={changer} />
                        ))}
                    </ul>
                )}
                {plats && choisi && <button type="button" className="bouton bouton_jaune voir_addition" onClick={ouvrirAddition}>Voir l'addition</button>}
            </div>
        </section>
    );
}
