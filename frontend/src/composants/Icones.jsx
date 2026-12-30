import { faFacebookF } from '@fortawesome/free-brands-svg-icons/faFacebookF';
import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram';
import { faTiktok } from '@fortawesome/free-brands-svg-icons/faTiktok';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons/faWhatsapp';

const MARQUES = { facebook: faFacebookF, instagram: faInstagram, tiktok: faTiktok, whatsapp: faWhatsapp };

export function Marque({ nom }) {
    const [largeur, hauteur, , , trace] = MARQUES[nom].icon;
    return <svg className="icone" viewBox={`0 0 ${largeur} ${hauteur}`} fill="currentColor" aria-hidden="true"><path d={trace} /></svg>;
}

const TRACES = {
    email: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>,
    lieu: <><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></>,
    telephone: <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />,
    personne: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    panier: <><path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" /><path d="M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5" /></>,
    pause: <path d="M9 6v12M15 6v12" />,
    lecture: <path d="m8 5 11 7-11 7V5Z" />,
};

export function Icone({ nom }) {
    return <svg className="icone trait" viewBox="0 0 24 24" aria-hidden="true">{TRACES[nom]}</svg>;
}
