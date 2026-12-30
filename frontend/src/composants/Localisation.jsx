import { useState } from 'react';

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
            <div>
                <h3>La boutique, au Petit marché d'Odza</h3>
                <p>Venez récupérer votre commande sur place ou laissez-vous guider jusqu'à nous depuis votre position actuelle.</p>
                <div className="localisation_actions">
                    <button type="button" className="bouton bouton_jaune" disabled={recherche} onClick={localiser}>Itinéraire depuis ma position</button>
                    <a className="bouton bouton_contour" target="_blank" rel="noopener" href={depart
                        ? `https://www.google.com/maps/dir/?api=1&origin=${depart}&destination=${BOUTIQUE}&travelmode=driving`
                        : `https://www.google.com/maps/search/?api=1&query=${BOUTIQUE}`}>Ouvrir dans Google Maps</a>
                </div>
                <p className="localisation_statut" role="status">{statut}</p>
            </div>
            <div className="localisation_carte">
                <iframe title="Carte : GoFood, Petit marché d'Odza, Yaoundé" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={depart
                    ? `https://maps.google.com/maps?saddr=${depart}&daddr=${BOUTIQUE}&output=embed`
                    : `https://www.google.com/maps?q=${BOUTIQUE}&z=16&output=embed`} />
            </div>
        </div>
    );
}
