import { useEffect, useState } from 'react';
import { api } from './api.js';
import Accueil from './composants/Accueil.jsx';
import APropos from './composants/APropos.jsx';
import Carte from './composants/Carte.jsx';
import Compte from './composants/Compte.jsx';
import Contact from './composants/Contact.jsx';
import EnTete from './composants/EnTete.jsx';
import Fonctionnalites from './composants/Fonctionnalites.jsx';
import Livraison from './composants/Livraison.jsx';
import Panier from './composants/Panier.jsx';
import PanierFlottant from './composants/PanierFlottant.jsx';
import PiedDePage from './composants/PiedDePage.jsx';
import Vitrine from './composants/Vitrine.jsx';
import { useCarte } from './hooks/useCarte.js';
import { usePanier } from './hooks/usePanier.js';

export default function App() {
    const { plats, serveur } = useCarte();
    const [utilisateur, setUtilisateur] = useState(null);
    const [panneau, setPanneau] = useState(null); // 'panier', 'connexion', 'inscription' ou null
    const { quantites, changer, vider } = usePanier();

    useEffect(() => {
        if (serveur) api.compte().then(setUtilisateur, () => {});
    }, [serveur]);

    useEffect(() => {
        // Lien direct vers une section (…/#contact)
        const cible = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (cible) cible.scrollIntoView();
    }, []);

    // Un plat retiré de la carte disparaît aussi du panier
    const lignes = (plats ?? []).filter(p => quantites[p.id]).map(p => ({ ...p, quantite: quantites[p.id] }));
    const nombre = lignes.reduce((n, l) => n + l.quantite, 0);
    const fermer = () => setPanneau(null);

    return (
        <>
            <EnTete serveur={serveur} utilisateur={utilisateur} ouvrir={setPanneau} />
            <main>
                <Accueil />
                <Vitrine plats={plats} serveur={serveur} quantites={quantites} changer={changer} />
                <Fonctionnalites />
                <Carte plats={plats} serveur={serveur} quantites={quantites} changer={changer} nombre={nombre} ouvrirPanier={() => setPanneau('panier')} />
                <APropos />
                <Livraison />
                <Contact serveur={serveur} utilisateur={utilisateur} />
            </main>
            <PiedDePage />
            {serveur && <PanierFlottant nombre={nombre} ouvrir={() => setPanneau('panier')} />}
            {panneau === 'panier' && <Panier lignes={lignes} changer={changer} vider={vider} utilisateur={utilisateur} fermer={fermer} />}
            {(panneau === 'connexion' || panneau === 'inscription') && <Compte depart={panneau} utilisateur={utilisateur} setUtilisateur={setUtilisateur} fermer={fermer} />}
        </>
    );
}
