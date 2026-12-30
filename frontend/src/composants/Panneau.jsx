import { useApparition } from '../hooks/useApparition.js';

// Le panneau de bois suspendu à l'entrée de chaque pièce
export default function Panneau({ children }) {
    const [ref, vu] = useApparition();
    return <p ref={ref} className={`panneau ${vu ? 'vu' : ''}`}><span>{children}</span></p>;
}
