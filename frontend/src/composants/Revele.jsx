import { useApparition } from '../hooks/useApparition.js';

// Fait apparaître son contenu quand il arrive à l'écran.
// effet : '' (monte en fondu) ou 'photo' (l'image se dévoile) ; rang : décalage dans une série
export default function Revele({ as: Balise = 'div', effet = '', rang = 0, className = '', children, ...reste }) {
    const [ref, vu] = useApparition();
    return (
        <Balise ref={ref} className={`revele ${effet} ${vu ? 'vu' : ''} ${className}`} style={{ '--rang': rang }} {...reste}>
            {children}
        </Balise>
    );
}
