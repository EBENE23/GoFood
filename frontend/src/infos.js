// Coordonnées et réseaux du restaurant : tout se modifie ici
export const TELEPHONE = { lien: 'tel:+237696922124', texte: '+237 696 922 124' };
export const whatsapp = message => `https://wa.me/237696922124?text=${encodeURIComponent(message)}`;
export const WHATSAPP = whatsapp('Bonjour GoFood, je souhaite commander.');
export const EMAIL = 'pivaebene@gmail.com';

// Collez l'adresse complète de chaque page entre les guillemets.
// Sans lien, le logo s'affiche dans le pied de page mais n'est pas cliquable.
export const RESEAUX = {
    instagram: '',
    facebook: '',
    tiktok: '',
};

// Plats présentés dans l'assiette animée. Pour en ajouter un : déposez la photo
// (carrée, 900 px ou plus) dans public/images, puis ajoutez une ligne ici.
// « id » est celui du plat dans carte.json : il donne le prix et le bouton du panier.
export const VEDETTES = [
    { id: 'ndole', nom: 'Ndolé', image: '/images/ndole.webp', texte: 'Des feuilles de ndolé fondantes, des crevettes dorées, du plantain et des bâtons de manioc.' },
    { id: 'poulet-dg', nom: 'Poulet DG', image: '/images/poulet-dg.jpg', texte: 'Poulet mijoté, plantain mûr et légumes colorés, enrobés de leur sauce.' },
    { id: 'koki', nom: 'Koki', image: '/images/koki.jpg', texte: 'Un gâteau de haricots doré et fondant, cuit lentement à la vapeur.' },
    { id: 'okok', nom: 'Okok', image: '/images/okok.jpg', texte: "Des feuilles d'okok finement coupées, dans une sauce onctueuse." },
    { id: 'eru', nom: 'Eru', image: '/images/eru.avif', texte: 'Eru mijoté et généreux, servi avec son water fufu.' },
];
