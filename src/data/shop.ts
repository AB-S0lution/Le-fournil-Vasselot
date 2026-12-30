import type { Batch, Review, Weekday } from './types';

interface Shop {
  name: string;
  street: string;
  city: string;
  phone: string;
  phoneHref: string;
  directionsUrl: string;
  mapEmbedUrl: string;
  contactEmail: string;
  opensAt: number;
  closesAt: number;
  closedDay: Weekday;
}

export const SHOP: Shop = {
  name: 'Le Fournil Vasselot',
  street: '13 rue Vasselot',
  city: '35000 Rennes',
  phone: '02 99 79 02 07',
  phoneHref: 'tel:+33299790207',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Le+Fournil+Vasselot+13+rue+Vasselot+Rennes',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Le+Fournil+Vasselot,+13+rue+Vasselot,+35000+Rennes&output=embed',
  /** Set the bakery's address here to turn on the "Envoyer par e-mail" button. */
  contactEmail: '',
  /** Tuesday to Sunday, 7:00 to 20:00. From public directories, to confirm. */
  opensAt: 7 * 60,
  closesAt: 20 * 60,
  closedDay: 1,
};

/** Monday first, the way a French shop window lists them. */
export const WEEK: readonly { day: Weekday; label: string; short: string }[] = [
  { day: 1, label: 'Lundi', short: 'lun.' },
  { day: 2, label: 'Mardi', short: 'mar.' },
  { day: 3, label: 'Mercredi', short: 'mer.' },
  { day: 4, label: 'Jeudi', short: 'jeu.' },
  { day: 5, label: 'Vendredi', short: 'ven.' },
  { day: 6, label: 'Samedi', short: 'sam.' },
  { day: 0, label: 'Dimanche', short: 'dim.' },
];

/** Demo schedule: what comes out of the oven, and when. */
export const BATCHES: readonly Batch[] = [
  { at: 7 * 60, label: 'Croissants', detail: 'et pains au chocolat, encore tièdes' },
  { at: 8 * 60 + 30, label: 'Pains de campagne', detail: 'au levain, à laisser refroidir' },
  { at: 10 * 60, label: 'Cookies du matin', detail: 'caramel, cacahuète, sarrasin' },
  { at: 11 * 60 + 30, label: 'Baguettes au sésame', detail: 'pour le déjeuner' },
  { at: 13 * 60, label: 'Canelés', detail: 'à attendre une heure, vraiment' },
  { at: 14 * 60 + 30, label: 'Kouign-amann', detail: 'il colle aux doigts, c’est normal' },
  { at: 16 * 60, label: 'Cookies du goûter', detail: 'les six saveurs' },
  { at: 17 * 60 + 30, label: 'Baguettes tradition', detail: 'la dernière fournée du jour' },
];

/** Demo visit levels per opening hour, 7:00 to 19:00, from 0 (empty) to 100 (queue outside). */
export const BUSYNESS: Readonly<Record<Weekday, readonly number[]>> = {
  0: [18, 34, 58, 86, 97, 82, 47, 26, 31, 44, 38, 24, 12],
  1: [],
  2: [22, 41, 33, 24, 39, 71, 54, 21, 27, 58, 63, 49, 23],
  3: [21, 39, 36, 33, 46, 74, 52, 28, 41, 79, 66, 45, 21],
  4: [23, 43, 31, 26, 42, 73, 57, 22, 25, 55, 64, 52, 26],
  5: [24, 44, 35, 29, 45, 78, 61, 27, 34, 68, 76, 61, 33],
  6: [16, 32, 61, 88, 94, 87, 63, 48, 59, 83, 72, 46, 22],
};

/** Rating comes from the previous version of the site. */
export const RATING = { score: '4,4', count: '1 200' } as const;

/** Invented for the demo. Replace with real customer reviews before going live. */
export const REVIEWS: readonly Review[] = [
  { quote: 'Je venais pour une baguette. Je suis repartie avec quatre cookies et une baguette.', author: 'Maëlle R.', context: 'habite rue Saint-Georges', flavor: 'caramel' },
  { quote: 'Le caramel coule vraiment. Prévoyez une serviette.', author: 'Idriss B.', context: 'client du samedi', flavor: 'caramel' },
  { quote: 'La baguette au sésame ne survit jamais au trajet du retour.', author: 'Yann L.', context: 'vient à vélo', flavor: 'cacahuete' },
  { quote: 'Enfin un cookie vegan qui a le goût de quelque chose. Le blé noir, c’est malin.', author: 'Soizic P.', context: 'étudiante', flavor: 'sarrasin' },
  { quote: 'Il y a du monde le dimanche, mais ça avance vite et ça sent bon.', author: 'Gérard M.', context: 'voisin', flavor: 'pistache' },
];
