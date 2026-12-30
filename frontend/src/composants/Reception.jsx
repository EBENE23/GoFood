import { useState } from 'react';
import { api, TELEPHONE } from '../api.js';
import Localisation from './Localisation.jsx';
import Panneau from './Panneau.jsx';

function Formulaire({ utilisateur }) {
    const [etat, setEtat] = useState({}); // { envoi, erreur, ok }

    async function envoyer(e) {
        e.preventDefault();
        const formulaire = e.currentTarget;
        setEtat({ envoi: true });
        try {
            await api.envoyerMessage(Object.fromEntries(new FormData(formulaire)));
            formulaire.reset();
            setEtat({ ok: true });
        } catch (erreur) {
            setEtat({ erreur: erreur.message });
        }
    }

    return (
        // La clé remet les champs à jour quand on se connecte ou se déconnecte
        <form className="formulaire" onSubmit={envoyer} key={utilisateur?.id}>
            <div className="champs_ligne">
                <label>Votre nom<input name="nom" autoComplete="name" maxLength="100" required defaultValue={utilisateur?.nom} /></label>
                <label>Votre e-mail<input name="email" type="email" autoComplete="email" maxLength="254" required placeholder="vous@exemple.com" defaultValue={utilisateur?.email} /></label>
            </div>
            <label>Votre message<textarea name="message" rows="5" maxLength="2000" required placeholder="Une question, un événement à organiser, une allergie…" /></label>
            <button type="submit" className="bouton bouton_rouge" disabled={etat.envoi}>{etat.envoi ? 'Envoi…' : 'Envoyer le message'}</button>
            <p role="status" className={etat.erreur ? 'erreur' : 'succes'}>{etat.erreur ?? (etat.ok && 'Merci ! Votre message est bien arrivé au restaurant.')}</p>
        </form>
    );
}

export default function Reception({ utilisateur }) {
    return (
        <section className="piece reception" id="contact">
            <Panneau>L'accueil</Panneau>
            <div className="contenu">
                <div className="livre">
                    <div className="page">
                        <h2>Écrivez&#8209;nous dans le livre d'accueil</h2>
                        <p>Une question ou une demande particulière ? Laissez-nous un message.</p>
                        <ul className="contact_infos">
                            <li>
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                                <div><span>Adresse</span><p>Yaoundé, Petit marché d'Odza</p></div>
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" /></svg>
                                <div><span>Téléphone</span><a href={TELEPHONE.lien}>{TELEPHONE.texte}</a></div>
                            </li>
                        </ul>
                    </div>
                    <div className="page"><Formulaire utilisateur={utilisateur} /></div>
                </div>
                <Localisation />
            </div>
        </section>
    );
}
