import { useEffect, useRef } from 'react';

// Fenêtre posée au-dessus du site : <dialog> gère Échap et garde le clavier à l'intérieur
export default function Fenetre({ titre, classe, fermer, children }) {
    const ref = useRef(null);
    useEffect(() => {
        const fenetre = ref.current;
        if (!fenetre.open) fenetre.showModal();
        return () => fenetre.close();
    }, []);

    return (
        <dialog ref={ref} className={`fenetre ${classe}`} aria-labelledby="fenetre_titre"
            onCancel={e => { e.preventDefault(); fermer(); }}
            onPointerDown={e => e.target === e.currentTarget && fermer()}>
            <div className="fenetre_contenu">
                <div className="fenetre_tete">
                    <h2 id="fenetre_titre">{titre}</h2>
                    <button type="button" className="fermer" aria-label="Fermer" onClick={fermer}>×</button>
                </div>
                {children}
            </div>
        </dialog>
    );
}
