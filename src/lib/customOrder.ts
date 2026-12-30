export interface OrderType {
  id: string;
  name: string;
  description: string;
  /** How the request reads in a sentence: "je souhaite commander …" */
  phrase: string;
  /** Demo price range per guest, in cents. */
  perGuest?: readonly [number, number];
}

export const ORDER_TYPES: readonly OrderType[] = [
  { id: 'anniversaire', name: 'Gâteau d’anniversaire', description: 'Avec le thème et l’inscription de votre choix.', phrase: 'un gâteau d’anniversaire', perGuest: [380, 520] },
  { id: 'mariage', name: 'Mariage ou grande fête', description: 'Pièce montée, gâteau à étages, desserts.', phrase: 'un gâteau ou des desserts pour un mariage ou une grande fête', perGuest: [550, 890] },
  { id: 'cookies', name: 'Cookies en nombre', description: 'Pour un cadeau, une équipe, une fête.', phrase: 'des cookies en nombre', perGuest: [260, 310] },
  { id: 'viennoiseries', name: 'Plateau de viennoiseries', description: 'Petit-déjeuner d’équipe, brunch, réunion.', phrase: 'un plateau de viennoiseries', perGuest: [240, 330] },
  { id: 'sale', name: 'Plateau salé', description: 'Mini-sandwichs, quiches et pains garnis.', phrase: 'un plateau salé', perGuest: [620, 940] },
  { id: 'pain', name: 'Pains en quantité', description: 'Baguettes, pains spéciaux, pains de mie.', phrase: 'du pain en grande quantité', perGuest: [90, 140] },
  { id: 'saison', name: 'Spécialité de saison', description: 'Galette des rois, bûche, gâteau de Pâques.', phrase: 'une spécialité de saison', perGuest: [410, 560] },
  { id: 'autre', name: 'Autre demande', description: 'Décrivez votre idée, la boulangerie répondra.', phrase: 'une commande personnalisée' },
];

export interface CustomOrder {
  type: string;
  people: string;
  date: string;
  diet: string;
  details: string;
  name: string;
  phone: string;
}

export const EMPTY_ORDER: CustomOrder = { type: '', people: '', date: '', diet: '', details: '', name: '', phone: '' };

export type CustomOrderErrors = Partial<Record<keyof CustomOrder, string>>;

export const MIN_DAYS_AHEAD = 3;

export function toDateInput(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, '0')}`;
}

export function earliestDate(now: Date): string {
  return toDateInput(new Date(now.getFullYear(), now.getMonth(), now.getDate() + MIN_DAYS_AHEAD));
}

function parseDateInput(value: string): Date {
  const [year = 0, month = 1, day = 1] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function isValidPhone(value: string): boolean {
  return /^(?:\+33|0033|0)[1-9]\d{8}$/.test(value.replace(/[\s.()-]/g, ''));
}

export function validateCustomOrder(order: CustomOrder, now: Date): CustomOrderErrors {
  const errors: CustomOrderErrors = {};
  if (!order.type) errors.type = 'Choisissez un type de commande.';
  if (order.people) {
    const people = Number(order.people);
    if (!Number.isInteger(people) || people < 1 || people > 500) errors.people = 'Indiquez un nombre entre 1 et 500.';
  }
  if (!order.date) errors.date = 'Indiquez la date de retrait souhaitée.';
  else if (order.date < earliestDate(now)) errors.date = `Comptez au moins ${MIN_DAYS_AHEAD} jours de préparation.`;
  else if (parseDateInput(order.date).getDay() === 1) errors.date = 'La boulangerie est fermée le lundi. Choisissez un autre jour.';
  if (!order.name.trim()) errors.name = 'Indiquez votre nom.';
  if (!isValidPhone(order.phone)) errors.phone = 'Indiquez un numéro à dix chiffres, par exemple 06 12 34 56 78.';
  return errors;
}

export function estimate(order: Pick<CustomOrder, 'type' | 'people'>): readonly [number, number] | null {
  const range = ORDER_TYPES.find((type) => type.id === order.type)?.perGuest;
  const people = Number(order.people);
  if (!range || !Number.isInteger(people) || people < 1 || people > 500) return null;
  return [range[0] * people, range[1] * people];
}

export function buildOrderMessage(order: CustomOrder): string {
  const phrase = ORDER_TYPES.find((type) => type.id === order.type)?.phrase ?? 'une commande personnalisée';
  const people = Number(order.people);
  const guests = people > 0 ? ` pour ${people} personne${people > 1 ? 's' : ''}` : '';
  const date = parseDateInput(order.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const diet = order.diet.trim();
  const details = order.details.trim();
  return [
    `Bonjour, je souhaite commander ${phrase}${guests}, à récupérer le ${date}.`,
    ...(diet ? [`Allergies ou régime : ${diet}`] : []),
    ...(details ? [`Mon idée : ${details}`] : []),
    'Merci de me recontacter pour confirmer.',
    `${order.name.trim()}, ${order.phone.trim()}`,
  ].join('\n');
}
