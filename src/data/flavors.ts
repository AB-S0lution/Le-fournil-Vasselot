import type { Flavor, FlavorId } from './types';

/**
 * Demo content. Names of the first three flavours come from the bakery;
 * recipes, weights, prices and the other flavours are placeholders to validate.
 */
export const FLAVORS: readonly Flavor[] = [
  {
    id: 'caramel',
    name: 'Caramel beurre salé',
    shortName: 'Caramel',
    tagline: 'Le caramel fond, la fleur de sel réveille tout.',
    story: 'Le caramel est cuit jusqu’à ce qu’il accroche un peu, puis glissé au cœur de la pâte encore froide. À la sortie du four, il coule.',
    priceCents: 290,
    weightGrams: 95,
    bake: { minutes: 11, celsius: 175 },
    texture: 'Bords croustillants, cœur coulant',
    tip: 'Douze secondes au micro-ondes et le caramel repart.',
    ingredients: [
      { name: 'Caramel au beurre salé', detail: 'cuit sur place, au cœur et en éclats' },
      { name: 'Beurre demi-sel', detail: 'noisette, refroidi une nuit' },
      { name: 'Chocolat blanc', detail: 'en pépites épaisses' },
      { name: 'Fleur de sel de Guérande', detail: 'à la main, à la sortie du four' },
      { name: 'Farine de blé T55', detail: 'meunerie bretonne' },
    ],
    allergens: ['gluten', 'lait', 'œufs', 'soja'],
    crumbs: ['#f0cf8c', '#d69a4a', '#9a5a1e'],
  },
  {
    id: 'cacahuete',
    name: 'Cacahuète',
    shortName: 'Cacahuète',
    tagline: 'Croquant, généreux, un peu salé.',
    story: 'Des cacahuètes grillées entières dessus, une pâte de cacahuète dedans. Le chocolat noir est là pour l’équilibre.',
    priceCents: 290,
    weightGrams: 100,
    bake: { minutes: 12, celsius: 175 },
    texture: 'Croquant dessus, dense dedans',
    tip: 'À tremper dans un verre de lait froid.',
    ingredients: [
      { name: 'Cacahuètes grillées', detail: 'entières, torréfiées chaque matin' },
      { name: 'Pâte de cacahuète', detail: 'sans sucre ajouté, dans la pâte' },
      { name: 'Chocolat noir 64 %', detail: 'coupé au couteau' },
      { name: 'Sucre roux', detail: 'pour le moelleux' },
      { name: 'Farine de blé T55', detail: 'meunerie bretonne' },
    ],
    allergens: ['gluten', 'lait', 'œufs', 'arachides', 'soja'],
    crumbs: ['#f0cf92', '#cf9a50', '#4a2a1b'],
  },
  {
    id: 'speculoos',
    name: 'Spéculoos',
    shortName: 'Spéculoos',
    tagline: 'Les épices du biscuit, version cookie.',
    story: 'Cannelle, muscade, girofle\u00a0: le mélange du biscuit entre dans la pâte, et les éclats dessus restent craquants.',
    priceCents: 290,
    weightGrams: 95,
    bake: { minutes: 11, celsius: 170 },
    texture: 'Moelleux, avec des éclats craquants',
    tip: 'Avec un café serré, sans discuter.',
    ingredients: [
      { name: 'Éclats de spéculoos', detail: 'biscuits cassés à la main' },
      { name: 'Pâte de spéculoos', detail: 'en ruban au centre' },
      { name: 'Cannelle, muscade, girofle', detail: 'moulues la semaine même' },
      { name: 'Vergeoise brune', detail: 'pour la couleur et le goût de réglisse' },
      { name: 'Chocolat blanc', detail: 'quelques pépites seulement' },
    ],
    allergens: ['gluten', 'lait', 'œufs', 'soja'],
    crumbs: ['#d99a5c', '#a85a2c', '#6e3013'],
  },
  {
    id: 'chocolat',
    name: 'Tout chocolat',
    shortName: 'Chocolat',
    tagline: 'Cacao dans la pâte, chocolat partout ailleurs.',
    story: 'Deux chocolats, un noir qui fond et un très noir qui résiste. Une pincée de sel pour que ça reste net en bouche.',
    priceCents: 320,
    weightGrams: 105,
    bake: { minutes: 10, celsius: 180 },
    texture: 'Presque un fondant',
    tip: 'Tiède avec une boule de glace vanille.',
    ingredients: [
      { name: 'Chocolat noir 70 %', detail: 'en gros morceaux' },
      { name: 'Cacao brut', detail: 'non sucré, dans la pâte' },
      { name: 'Ganache noire', detail: 'au centre' },
      { name: 'Beurre demi-sel', detail: 'juste fondu' },
      { name: 'Fleur de sel de Guérande', detail: 'à la main' },
    ],
    allergens: ['gluten', 'lait', 'œufs', 'soja'],
    crumbs: ['#8a5a44', '#5a3020', '#2b1510'],
  },
  {
    id: 'pistache',
    name: 'Pistache framboise',
    shortName: 'Pistache',
    tagline: 'Gras et vert d’un côté, vif et rouge de l’autre.',
    story: 'La pâte prend la couleur de la pistache, sans colorant. La framboise éclate à la cuisson et laisse des taches acides.',
    priceCents: 340,
    weightGrams: 100,
    bake: { minutes: 11, celsius: 170 },
    texture: 'Tendre, avec des pistaches entières',
    tip: 'Le meilleur le jour même, à cause du fruit.',
    ingredients: [
      { name: 'Pistaches', detail: 'entières et en poudre' },
      { name: 'Framboises', detail: 'en morceaux, posées avant cuisson' },
      { name: 'Praliné pistache', detail: 'au centre' },
      { name: 'Chocolat blanc', detail: 'en pépites' },
      { name: 'Farine de blé T55', detail: 'meunerie bretonne' },
    ],
    allergens: ['gluten', 'lait', 'œufs', 'fruits à coque', 'soja'],
    crumbs: ['#dfe0a0', '#a9b45a', '#b0243f'],
  },
  {
    id: 'sarrasin',
    name: 'Sarrasin chocolat noir',
    shortName: 'Sarrasin',
    tagline: 'Le cookie vegan, au blé noir breton.',
    story: 'Farine de blé noir, huile de tournesol, chocolat noir et kasha grillé. Il part vite\u00a0: mieux vaut passer tôt.',
    priceCents: 310,
    weightGrams: 90,
    bake: { minutes: 12, celsius: 175 },
    texture: 'Sablé, croustillant',
    tip: 'Avec un cidre brut, essayez.',
    ingredients: [
      { name: 'Farine de blé noir', detail: 'de Bretagne, à 60 %' },
      { name: 'Chocolat noir 70 %', detail: 'sans lait' },
      { name: 'Kasha', detail: 'graines de sarrasin grillées' },
      { name: 'Purée d’amande', detail: 'à la place du beurre' },
      { name: 'Sirop d’érable', detail: 'à la place de l’œuf' },
    ],
    allergens: ['gluten', 'fruits à coque', 'soja'],
    vegan: true,
    crumbs: ['#b99a80', '#7a5a45', '#3a241a'],
  },
];

const FLAVOR_BY_ID = new Map(FLAVORS.map((flavor) => [flavor.id, flavor]));

export function getFlavor(id: FlavorId): Flavor {
  const flavor = FLAVOR_BY_ID.get(id);
  if (!flavor) throw new Error(`Unknown flavour: ${id}`);
  return flavor;
}
