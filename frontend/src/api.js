// Tous les échanges avec le backend Express passent par ici
async function appeler(chemin, corps) {
    let reponse;
    try {
        reponse = await fetch(`/api${chemin}`, corps === undefined ? undefined : {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(corps),
        });
    } catch {
        throw new Error('Connexion impossible. Vérifiez votre réseau puis réessayez.');
    }
    if (reponse.status === 204) return null;
    const donnees = await reponse.json().catch(() => undefined);
    if (!reponse.ok || donnees === undefined) throw new Error(donnees?.erreur ?? 'Le restaurant ne répond pas pour le moment. Réessayez dans un instant.');
    return donnees;
}

export const api = {
    plats: () => appeler('/plats'),
    envoyerMessage: message => appeler('/messages', message),
    commander: commande => appeler('/commandes', commande),
    mesCommandes: () => appeler('/commandes'),
    compte: () => appeler('/compte'),
    inscription: infos => appeler('/compte/inscription', infos),
    connexion: infos => appeler('/compte/connexion', infos),
    deconnexion: () => appeler('/compte/deconnexion', {}),
};

export const enFcfa = montant => `${montant.toLocaleString('fr-FR')} FCFA`;
export const TELEPHONE = { lien: 'tel:+237696922124', texte: '+237 696 922 124' };
