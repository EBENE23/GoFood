import { useCallback, useEffect, useState } from 'react';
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
import PiedDePage from './composants/PiedDePage.jsx';
import Vitrine from './composants/Vitrine.jsx';
import { usePanier } from './hooks/usePanier.js';

export default function App() {
    const [plats, setPlats] = useState(null);
    const [erreurCarte, setErreurCarte] = useState('');
    const [utilisateur, setUtilisateur] = useState(null);
    const [panneau, setPanneau] = useState(null); // 'panier', 'connexion', 'inscription' ou null
    const { quantites, changer, vider } = usePanier();

    const chargerCarte = useCallback(() => {
        setErreurCarte('');
        api.plats().then(setPlats, e => setErreurCarte(e.message));
    }, []);

    useEffect(() => {
        chargerCarte();
        api.compte().then(setUtilisateur, () => {}); // hors ligne : on reste simple visiteur
        // Lien direct vers une section (…/#contact)
        const cible = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (cible) cible.scrollIntoView();
    }, [chargerCarte]);

    // Un plat retiré de la carte disparaît aussi du panier
    const lignes = (plats ?? []).filter(p => quantites[p.id]).map(p => ({ ...p, quantite: quantites[p.id] }));
    const nombre = lignes.reduce((n, l) => n + l.quantite, 0);
    const fermer = () => setPanneau(null);

    return (
        <>
            <EnTete nombre={nombre} utilisateur={utilisateur} ouvrir={setPanneau} />
            <main>
                <Accueil />
                <Vitrine plats={plats} quantites={quantites} changer={changer} />
                <Fonctionnalites />
                <Carte plats={plats} erreur={erreurCarte} recharger={chargerCarte} quantites={quantites} changer={changer} nombre={nombre} ouvrirPanier={() => setPanneau('panier')} />
                <APropos />
                <Livraison />
                <Contact utilisateur={utilisateur} />
            </main>
            <PiedDePage />
            {panneau === 'panier' && <Panier lignes={lignes} changer={changer} vider={vider} utilisateur={utilisateur} fermer={fermer} />}
            {(panneau === 'connexion' || panneau === 'inscription') && <Compte depart={panneau} utilisateur={utilisateur} setUtilisateur={setUtilisateur} fermer={fermer} />}
        </>
    );
}
