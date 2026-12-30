import { useState } from 'react';
import { api, enFcfa } from '../api.js';
import Fenetre from './Fenetre.jsx';
import Quantite from './Quantite.jsx';

export default function Addition({ lignes, changer, vider, utilisateur, fermer }) {
    const [mode, setMode] = useState('livraison');
    const [envoi, setEnvoi] = useState(false);
    const [erreur, setErreur] = useState('');
    const [recu, setRecu] = useState(null);
    const total = lignes.reduce((somme, l) => somme + l.prix * l.quantite, 0);

    async function commander(e) {
        e.preventDefault();
        const champs = Object.fromEntries(new FormData(e.currentTarget));
        setEnvoi(true);
        setErreur('');
        try {
            const reponse = await api.commander({ ...champs, lignes: lignes.map(l => ({ id: l.id, quantite: l.quantite })) });
            setRecu({ ...reponse, mode });
            vider();
        } catch (e) {
            setErreur(e.message);
        } finally {
            setEnvoi(false);
        }
    }

    if (recu) {
        return (
            <Fenetre titre="Commande reçue" classe="addition" fermer={fermer}>
                <p role="status">Merci ! Votre commande n° <strong>{recu.numero}</strong> est arrivée en cuisine. Total : <strong>{enFcfa(recu.total)}</strong>.</p>
                <p>{recu.mode === 'livraison' ? 'Gardez votre téléphone à portée de main pour la livraison.' : "Passez la récupérer au Petit marché d'Odza."}</p>
                <button type="button" className="bouton bouton_rouge" onClick={fermer}>Continuer la visite</button>
            </Fenetre>
        );
    }

    if (!lignes.length) {
        return (
            <Fenetre titre="Votre addition" classe="addition" fermer={fermer}>
                <p>Votre table est encore vide. Choisissez une assiette pour commencer.</p>
                <a href="#menu" className="bouton bouton_rouge" onClick={fermer}>Voir la carte</a>
            </Fenetre>
        );
    }

    return (
        <Fenetre titre="Votre addition" classe="addition" fermer={fermer}>
            <ul className="lignes">
                {lignes.map(l => (
                    <li key={l.id}>
                        <span>{l.nom}</span>
                        <Quantite nom={l.nom} quantite={l.quantite} changer={ecart => changer(l.id, ecart)} />
                        <strong>{enFcfa(l.prix * l.quantite)}</strong>
                    </li>
                ))}
            </ul>
            <p className="total"><span>Total</span><strong>{enFcfa(total)}</strong></p>
            <form className="formulaire" onSubmit={commander}>
                <fieldset className="choix">
                    <legend>Comment souhaitez-vous être servi ?</legend>
                    {[['livraison', 'En livraison'], ['emporter', 'À emporter']].map(([valeur, nom]) => (
                        <label key={valeur}><input type="radio" name="mode" value={valeur} checked={mode === valeur} onChange={() => setMode(valeur)} />{nom}</label>
                    ))}
                </fieldset>
                <label>Votre nom<input name="nom" autoComplete="name" maxLength="100" required defaultValue={utilisateur?.nom} /></label>
                <label>Votre téléphone<input name="telephone" type="tel" autoComplete="tel" maxLength="25" required placeholder="+237 6…" /></label>
                {mode === 'livraison' && <label>Adresse de livraison<input name="adresse" autoComplete="street-address" maxLength="300" required placeholder="Quartier, rue, point de repère" /></label>}
                <label>Note pour la cuisine (facultatif)<input name="note" maxLength="500" placeholder="Sans piment, allergie…" /></label>
                {erreur && <p role="alert" className="erreur">{erreur}</p>}
                <button type="submit" className="bouton bouton_rouge" disabled={envoi}>{envoi ? 'Envoi en cuisine…' : 'Commander'}</button>
            </form>
        </Fenetre>
    );
}
