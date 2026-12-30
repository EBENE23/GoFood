import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';
import Addition from './composants/Addition.jsx';
import Carte from './composants/Carte.jsx';
import Compte from './composants/Compte.jsx';
import Comptoir from './composants/Comptoir.jsx';
import Cuisine from './composants/Cuisine.jsx';
import { Definitions } from './composants/Decors.jsx';
import EnTete from './composants/EnTete.jsx';
import Entree from './composants/Entree.jsx';
import PiedDePage from './composants/PiedDePage.jsx';
import Reception from './composants/Reception.jsx';
import { useAddition } from './hooks/useAddition.js';

export default function App() {
    const [plats, setPlats] = useState(null);
    const [erreurCarte, setErreurCarte] = useState('');
    const [utilisateur, setUtilisateur] = useState(null);
    const [panneau, setPanneau] = useState(null); // 'addition', 'connexion', 'inscription' ou null
    const { quantites, changer, vider } = useAddition();

    const chargerCarte = useCallback(() => {
        setErreurCarte('');
        api.plats().then(setPlats, e => setErreurCarte(e.message));
    }, []);

    useEffect(() => {
        chargerCarte();
        api.compte().then(setUtilisateur, () => {}); // hors ligne : on reste simple visiteur
        // Lien direct vers une pièce (…/#contact)
        const cible = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (cible) cible.scrollIntoView();
    }, [chargerCarte]);

    // Un plat retiré de la carte disparaît aussi de l'addition
    const lignes = (plats ?? []).filter(p => quantites[p.id]).map(p => ({ ...p, quantite: quantites[p.id] }));
    const nombre = lignes.reduce((n, l) => n + l.quantite, 0);
    const fermer = () => setPanneau(null);

    return (
        <>
            <Definitions />
            <EnTete nombre={nombre} utilisateur={utilisateur} ouvrir={setPanneau} />
            <main>
                <Entree />
                <Carte plats={plats} erreur={erreurCarte} recharger={chargerCarte} quantites={quantites} changer={changer} ouvrirAddition={() => setPanneau('addition')} />
                <Cuisine />
                <Comptoir />
                <Reception utilisateur={utilisateur} />
            </main>
            <PiedDePage />
            {panneau === 'addition' && <Addition lignes={lignes} changer={changer} vider={vider} utilisateur={utilisateur} fermer={fermer} />}
            {(panneau === 'connexion' || panneau === 'inscription') && <Compte depart={panneau} utilisateur={utilisateur} setUtilisateur={setUtilisateur} fermer={fermer} />}
        </>
    );
}
