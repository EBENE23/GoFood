export default function Quantite({ nom, quantite, changer }) {
    return (
        <div className="quantite" role="group" aria-label={`Quantité de ${nom}`}>
            <button type="button" aria-label={`Retirer un ${nom}`} onClick={() => changer(-1)}>−</button>
            <output>{quantite}</output>
            <button type="button" aria-label={`Ajouter un ${nom}`} disabled={quantite >= 50} onClick={() => changer(1)}>+</button>
        </div>
    );
}
