import { useState } from 'react';
import { api } from '../api.js';
import { EMAIL, TELEPHONE, whatsapp } from '../infos.js';
import { Icone } from './Icones.jsx';
import Localisation from './Localisation.jsx';
import Revele from './Revele.jsx';
import Titre from './Titre.jsx';

function Formulaire({ serveur, utilisateur }) {
    const [etat, setEtat] = useState({}); // { envoi, erreur, ok }

    async function envoyer(e) {
        e.preventDefault();
        const formulaire = e.currentTarget;
        if (serveur === false) {
            const { nom, email, message } = Object.fromEntries(new FormData(formulaire));
            window.open(whatsapp(`${message}\n\n${nom} (${email})`), '_blank', 'noopener');
            return;
        }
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
        <form className="formulaire contact_formulaire" onSubmit={envoyer} key={utilisateur?.id}>
            <div className="champs_ligne">
                <label>Votre nom<input name="nom" autoComplete="name" maxLength="100" required defaultValue={utilisateur?.nom} /></label>
                <label>Votre e-mail<input name="email" type="email" autoComplete="email" maxLength="254" required placeholder="vous@exemple.com" defaultValue={utilisateur?.email} /></label>
            </div>
            <label>Votre message<textarea name="message" rows="5" maxLength="2000" required placeholder="Une question, un événement à organiser, une allergie…" /></label>
            <button type="submit" className="bouton bouton_rouge bouton_grand" disabled={etat.envoi}>{etat.envoi ? 'Envoi…' : serveur === false ? 'Envoyer par WhatsApp' : 'Envoyer le message'}</button>
            <p role="status" className={etat.erreur ? 'erreur' : 'succes'}>{etat.erreur ?? (etat.ok && 'Merci ! Votre message est bien arrivé au restaurant.')}</p>
        </form>
    );
}

export default function Contact({ serveur, utilisateur }) {
    return (
        <section className="section" id="contact">
            <div className="contact_grille">
                <div>
                    <Titre surtitre="ON VOUS ÉCOUTE" texte="Une question ou une demande particulière ? Envoyez-nous un message.">Écrivez-<span>nous</span></Titre>
                    <ul className="contact_infos">
                        <Revele as="li">
                            <Icone nom="lieu" />
                            <div><span>Adresse</span><p>Yaoundé, Petit marché d'Odza</p></div>
                        </Revele>
                        <Revele as="li" rang={1}>
                            <Icone nom="telephone" />
                            <div><span>Téléphone</span><a href={TELEPHONE.lien}>{TELEPHONE.texte}</a></div>
                        </Revele>
                        <Revele as="li" rang={2}>
                            <Icone nom="email" />
                            <div><span>E-mail</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
                        </Revele>
                    </ul>
                </div>
                <Revele rang={1}><Formulaire serveur={serveur} utilisateur={utilisateur} /></Revele>
            </div>
            <Localisation />
        </section>
    );
}
