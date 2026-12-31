import { useState } from 'react';
import { api, enFcfa } from '../api.js';
import { whatsapp } from '../infos.js';
import Fenetre from './Fenetre.jsx';
import { Marque } from './Icones.jsx';
import Quantite from './Quantite.jsx';

// La commande en message WhatsApp ; « numero » si elle est déjà enregistrée par le backend
function rediger({ nom, telephone, adresse, note }, mode, lignes, total, numero) {
    return [
        numero ? `Bonjour GoFood, voici ma commande n° ${numero} :` : 'Bonjour GoFood, je souhaite commander :',
        ...lignes.map(l => `- ${l.quantite} x ${l.nom} : ${enFcfa(l.prix * l.quantite)}`),
        `Total : ${enFcfa(total)}`,
        '',
        `Nom : ${nom}`,
        ...(telephone ? [`Téléphone : ${telephone}`] : []),
        mode === 'livraison' ? `Livraison à : ${adresse}` : 'À emporter',
        ...(note ? [`Note : ${note}`] : []),
    ].join('\n');
}

export default function Panier({ serveur, lignes, changer, vider, utilisateur, fermer }) {
    const [mode, setMode] = useState('livraison');
    const [envoi, setEnvoi] = useState(false);
    const [erreur, setErreur] = useState('');
    const [recu, setRecu] = useState(null);
    const [lien, setLien] = useState(''); // commande prête dans WhatsApp
    const total = lignes.reduce((somme, l) => somme + l.prix * l.quantite, 0);

    async function commander(e) {
        e.preventDefault();
        const champs = Object.fromEntries(new FormData(e.currentTarget));
        if (!serveur) {
            const adresse = whatsapp(rediger(champs, mode, lignes, total));
            window.open(adresse, '_blank', 'noopener');
            setLien(adresse);
            return;
        }
        setEnvoi(true);
        setErreur('');
        try {
            const reponse = await api.commander({ ...champs, lignes: lignes.map(l => ({ id: l.id, quantite: l.quantite })) });
            setRecu({ ...reponse, mode, lien: whatsapp(rediger(champs, mode, lignes, reponse.total, reponse.numero)) });
            vider();
        } catch (e) {
            setErreur(e.message);
        } finally {
            setEnvoi(false);
        }
    }

    if (recu) {
        return (
            <Fenetre titre="Commande reçue" classe="panier" fermer={fermer}>
                <p role="status">Merci ! Votre commande n° <strong>{recu.numero}</strong> est enregistrée. Total : <strong>{enFcfa(recu.total)}</strong>.</p>
                <p>{recu.mode === 'livraison' ? 'Gardez votre téléphone à portée de main pour la livraison.' : "Passez la récupérer au Petit marché d'Odza."}</p>
                <p>Pour être servi plus vite, prévenez aussi le restaurant :</p>
                <a className="bouton bouton_whatsapp" href={recu.lien} target="_blank" rel="noopener"><Marque nom="whatsapp" />Envoyer sur WhatsApp</a>
                <button type="button" className="bouton bouton_contour" onClick={fermer}>Retour au site</button>
            </Fenetre>
        );
    }

    if (lien) {
        return (
            <Fenetre titre="Dernière étape" classe="panier" fermer={fermer}>
                <p role="status">Votre commande est écrite dans WhatsApp. Appuyez sur <strong>Envoyer</strong> dans la discussion pour qu'elle arrive au restaurant.</p>
                <a className="bouton bouton_whatsapp" href={lien} target="_blank" rel="noopener"><Marque nom="whatsapp" />Rouvrir WhatsApp</a>
                <button type="button" className="bouton bouton_contour" onClick={() => { vider(); fermer(); }}>C'est envoyé, vider mon panier</button>
                <button type="button" className="lien" onClick={() => setLien('')}>Modifier ma commande</button>
            </Fenetre>
        );
    }

    if (!lignes.length) {
        return (
            <Fenetre titre="Votre panier" classe="panier" fermer={fermer}>
                <p>Votre panier est vide. Choisissez un plat pour commencer.</p>
                <a href="#menu" className="bouton bouton_rouge" onClick={fermer}>Voir le menu</a>
            </Fenetre>
        );
    }

    return (
        <Fenetre titre="Votre panier" classe="panier" fermer={fermer}>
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
                {serveur && <label>Votre téléphone<input name="telephone" type="tel" autoComplete="tel" maxLength="25" required placeholder="+237 6…" /></label>}
                {mode === 'livraison' && <label>Adresse de livraison<input name="adresse" autoComplete="street-address" maxLength="300" required placeholder="Quartier, rue, point de repère" /></label>}
                <label>Note pour la cuisine (facultatif)<input name="note" maxLength="500" placeholder="Sans piment, allergie…" /></label>
                {erreur && <p role="alert" className="erreur">{erreur}</p>}
                {serveur
                    ? <button type="submit" className="bouton bouton_rouge" disabled={envoi}>{envoi ? 'Envoi en cuisine…' : 'Commander'}</button>
                    : <button type="submit" className="bouton bouton_whatsapp"><Marque nom="whatsapp" />Commander sur WhatsApp</button>}
            </form>
        </Fenetre>
    );
}
