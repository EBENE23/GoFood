import { enFcfa } from '../api.js';
import { whatsapp } from '../infos.js';
import { Marque } from './Icones.jsx';
import Quantite from './Quantite.jsx';

// Le bouton d'un plat : panier quand le backend répond, WhatsApp sinon
export default function Commander({ plat, serveur, quantite, changer, taille = '' }) {
    if (!serveur) {
        const message = `Bonjour GoFood, je souhaite commander : ${plat.nom} (${enFcfa(plat.prix)}).`;
        return <a className={`bouton bouton_whatsapp ${taille}`} href={whatsapp(message)} target="_blank" rel="noopener" aria-label={`Commander ${plat.nom} sur WhatsApp`}><Marque nom="whatsapp" />Commander</a>;
    }
    if (quantite) return <Quantite nom={plat.nom} quantite={quantite} changer={ecart => changer(plat.id, ecart)} />;
    return <button type="button" className={`bouton bouton_rouge ${taille}`} aria-label={`Ajouter ${plat.nom} au panier`} onClick={() => changer(plat.id, 1)}>Ajouter au panier</button>;
}
