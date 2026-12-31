import Quantite from './Quantite.jsx';

// Le bouton d'un plat : « Commander » le met dans le panier et laisse place au compteur.
// La commande elle-même se valide dans le panier.
export default function Commander({ plat, quantite, changer, taille = '' }) {
    if (quantite) return <Quantite nom={plat.nom} quantite={quantite} changer={ecart => changer(plat.id, ecart)} />;
    return <button type="button" className={`bouton bouton_rouge ${taille}`} aria-label={`Commander ${plat.nom}`} onClick={() => changer(plat.id, 1)}>Commander</button>;
}
