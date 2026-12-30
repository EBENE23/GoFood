export class ErreurSaisie extends Error {
    constructor(message, statut = 400) {
        super(message);
        this.statut = statut;
    }
}

export function texte(valeur, libelle, { max = 200, min = 1 } = {}) {
    const propre = typeof valeur === 'string' ? valeur.trim() : '';
    if (propre.length < min) throw new ErreurSaisie(min > 1 ? `${libelle} : ${min} caractères minimum.` : `${libelle} : ce champ est obligatoire.`);
    if (propre.length > max) throw new ErreurSaisie(`${libelle} : ${max} caractères maximum.`);
    return propre;
}

export const texteFacultatif = (valeur, libelle, options) =>
    typeof valeur === 'string' && valeur.trim() ? texte(valeur, libelle, options) : null;

export function email(valeur) {
    const propre = texte(valeur, 'E-mail', { max: 254 }).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(propre)) throw new ErreurSaisie("E-mail : l'adresse n'est pas valide.");
    return propre;
}

export function telephone(valeur) {
    const propre = texte(valeur, 'Téléphone', { max: 25 });
    const chiffres = propre.replace(/\D/g, '').length;
    if (!/^\+?[\d\s().-]+$/.test(propre) || chiffres < 8 || chiffres > 15) throw new ErreurSaisie("Téléphone : le numéro n'est pas valide.");
    return propre;
}
