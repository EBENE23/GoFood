import { useEffect, useState } from 'react';
import { api, enFcfa } from '../api.js';
import Fenetre from './Fenetre.jsx';

function MonCompte({ utilisateur, setUtilisateur, fermer }) {
    const [commandes, setCommandes] = useState(null);
    const [erreur, setErreur] = useState('');

    useEffect(() => { api.mesCommandes().then(setCommandes, e => setErreur(e.message)); }, []);

    const sortir = () => api.deconnexion().then(() => { setUtilisateur(null); fermer(); }, e => setErreur(e.message));

    return (
        <Fenetre titre={`Bonjour ${utilisateur.nom}`} classe="compte" fermer={fermer}>
            <h3>Vos commandes</h3>
            {erreur && <p role="alert" className="erreur">{erreur}</p>}
            {!commandes && !erreur && <p>Chargement…</p>}
            {commandes?.length === 0 && <p>Aucune commande pour le moment. Elles apparaîtront ici.</p>}
            <ul className="historique">
                {commandes?.map(c => (
                    <li key={c.numero}>
                        <strong>N° {c.numero}</strong><strong>{enFcfa(c.total)}</strong>
                        <span>{new Date(c.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}, {c.mode === 'livraison' ? 'en livraison' : 'à emporter'}</span>
                        <span>{c.lignes.map(l => `${l.quantite} × ${l.nom}`).join(', ')}</span>
                    </li>
                ))}
            </ul>
            <button type="button" className="bouton bouton_contour" onClick={sortir}>Se déconnecter</button>
        </Fenetre>
    );
}

export default function Compte({ depart, utilisateur, setUtilisateur, fermer }) {
    const [inscription, setInscription] = useState(depart === 'inscription');
    const [envoi, setEnvoi] = useState(false);
    const [erreur, setErreur] = useState('');

    if (utilisateur) return <MonCompte utilisateur={utilisateur} setUtilisateur={setUtilisateur} fermer={fermer} />;

    async function valider(e) {
        e.preventDefault();
        const champs = Object.fromEntries(new FormData(e.currentTarget));
        setEnvoi(true);
        setErreur('');
        try {
            setUtilisateur(await (inscription ? api.inscription : api.connexion)(champs));
            fermer();
        } catch (e) {
            setErreur(e.message);
            setEnvoi(false);
        }
    }

    return (
        <Fenetre titre={inscription ? 'Créer un compte' : 'Connexion'} classe="compte" fermer={fermer}>
            <form className="formulaire" onSubmit={valider}>
                {inscription && <label>Votre nom<input name="nom" autoComplete="name" maxLength="100" required /></label>}
                <label>Votre e-mail<input name="email" type="email" autoComplete="email" maxLength="254" required /></label>
                <label>Mot de passe{inscription && ' (8 caractères minimum)'}<input name="motDePasse" type="password" autoComplete={inscription ? 'new-password' : 'current-password'} minLength={inscription ? 8 : undefined} maxLength="72" required /></label>
                {erreur && <p role="alert" className="erreur">{erreur}</p>}
                <button type="submit" className="bouton bouton_rouge" disabled={envoi}>{envoi ? 'Un instant…' : inscription ? "S'inscrire" : 'Se connecter'}</button>
            </form>
            <button type="button" className="lien" onClick={() => { setInscription(!inscription); setErreur(''); }}>
                {inscription ? "J'ai déjà un compte" : 'Je n\'ai pas encore de compte'}
            </button>
        </Fenetre>
    );
}
