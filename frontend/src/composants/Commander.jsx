import Quantite from './Quantite.jsx';

// Le bouton d'un plat : l'ajouter au panier, puis régler la quantité
export default function Commander({ plat, quantite, changer, taille = '' }) {
    if (quantite) return <Quantite nom={plat.nom} quantite={quantite} changer={ecart => changer(plat.id, ecart)} />;
    return <button type="button" className={`bouton bouton_rouge ${taille}`} aria-label={`Ajouter ${plat.nom} au panier`} onClick={() => changer(plat.id, 1)}>Ajouter au panier</button>;
}
