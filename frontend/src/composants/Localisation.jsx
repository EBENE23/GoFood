import { useState } from 'react';
import Revele from './Revele.jsx';

const BOUTIQUE = encodeURIComponent("Petit marché d'Odza, Yaoundé");

export default function Localisation() {
    const [depart, setDepart] = useState(null);
    const [statut, setStatut] = useState('');
    const [recherche, setRecherche] = useState(false);

    function localiser() {
        if (!navigator.geolocation) return setStatut('Votre navigateur ne permet pas la géolocalisation.');
        setRecherche(true);
        setStatut('Recherche de votre position…');
        navigator.geolocation.getCurrentPosition(({ coords }) => {
            setDepart(`${coords.latitude.toFixed(6)},${coords.longitude.toFixed(6)}`);
            setStatut('Position trouvée.');
            setRecherche(false);
        }, erreur => {
            setStatut(erreur.code === erreur.PERMISSION_DENIED
                ? "Accès à la position refusé. Autorisez la localisation dans votre navigateur pour voir l'itinéraire."
                : 'Impossible de déterminer votre position pour le moment.');
            setRecherche(false);
        }, { enableHighAccuracy: true, timeout: 10000 });
    }

    return (
        <div className="localisation" id="localisation">
            <Revele className="localisation_texte">
                <p className="surtitre">NOUS TROUVER</p>
                <h3>La boutique, <span>au Petit marché d'Odza</span></h3>
                <p>Venez récupérer votre commande sur place ou laissez-vous guider jusqu'à nous depuis votre position actuelle.</p>
                <div className="localisation_actions">
                    <button type="button" className="bouton bouton_jaune" disabled={recherche} onClick={localiser}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2.5" /></svg>
                        Itinéraire depuis ma position
                    </button>
                    <a className="bouton bouton_contour" target="_blank" rel="noopener" href={depart
                        ? `https://www.google.com/maps/dir/?api=1&origin=${depart}&destination=${BOUTIQUE}&travelmode=driving`
                        : `https://www.google.com/maps/search/?api=1&query=${BOUTIQUE}`}>Ouvrir dans Google Maps</a>
                </div>
                <p className="localisation_statut" role="status">{statut}</p>
            </Revele>
            <Revele rang={1} className="localisation_carte">
                <iframe title="Carte : GoFood, Petit marché d'Odza, Yaoundé" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={depart
                    ? `https://maps.google.com/maps?saddr=${depart}&daddr=${BOUTIQUE}&output=embed`
                    : `https://www.google.com/maps?q=${BOUTIQUE}&z=16&output=embed`} />
            </Revele>
        </div>
    );
}
