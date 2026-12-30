import Revele from './Revele.jsx';

// En-tête commun aux sections : surtitre, titre et texte d'introduction
export default function Titre({ surtitre, children, texte }) {
    return (
        <Revele className="section_entete">
            <p className="surtitre">{surtitre}</p>
            <h2>{children}</h2>
            {texte && <p>{texte}</p>}
        </Revele>
    );
}
