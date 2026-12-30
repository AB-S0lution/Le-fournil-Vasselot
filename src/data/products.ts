import type { Allergen, Product, ProductCategory } from './types';

export const CATEGORIES: readonly { id: ProductCategory; label: string }[] = [
  { id: 'pains', label: 'Pains' },
  { id: 'viennoiseries', label: 'Viennoiseries' },
  { id: 'patisseries', label: 'Gâteaux' },
  { id: 'sale', label: 'Salé' },
];

/** Allergens worth filtering on: gluten is left out, almost everything here contains it. */
export const FILTERABLE_ALLERGENS: readonly Allergen[] = ['lait', 'œufs', 'fruits à coque', 'sésame'];

/** Demo catalogue: products, prices and allergens must be validated by the bakery. */
export const PRODUCTS: readonly Product[] = [
  { id: 'galette-rois', name: 'Galette des rois', description: 'Frangipane aux amandes, feuilletage inversé. Pour six.', category: 'patisseries', priceCents: 2450, allergens: ['gluten', 'lait', 'œufs', 'fruits à coque'], image: 'galette', availability: 'Tout le mois de janvier' },
  { id: 'croissant', name: 'Croissant au beurre', description: 'Trois jours de travail, pur beurre.', category: 'viennoiseries', priceCents: 130, allergens: ['gluten', 'lait', 'œufs'], image: 'croissant' },
  { id: 'canele', name: 'Canelé', description: 'Croûte foncée, cœur moelleux.', category: 'patisseries', priceCents: 240, allergens: ['gluten', 'lait', 'œufs'], image: 'canele' },
  { id: 'kouign-amann', name: 'Kouign-amann', description: 'Le gâteau breton, beurré et caramélisé.', category: 'patisseries', priceCents: 320, allergens: ['gluten', 'lait'], image: 'kouign' },
  { id: 'baguette-sesame', name: 'Baguette au sésame', description: 'La croustillante que beaucoup de clients citent en premier.', category: 'pains', priceCents: 155, allergens: ['gluten', 'sésame'], image: 'baguette' },
  { id: 'pain-campagne', name: 'Pain de campagne', description: 'Levain, longue fermentation. Se garde quatre jours.', category: 'pains', priceCents: 480, allergens: ['gluten'], image: 'boule' },

  { id: 'baguette-tradition', name: 'Baguette tradition', description: 'Farine, eau, sel, levure. Rien d’autre.', category: 'pains', priceCents: 135, allergens: ['gluten'] },
  { id: 'pain-ble-noir', name: 'Pain au blé noir', description: 'Mie serrée, goût de noisette.', category: 'pains', priceCents: 520, allergens: ['gluten'] },
  { id: 'pain-cereales', name: 'Pain aux céréales', description: 'Lin, tournesol, sésame, pavot.', category: 'pains', priceCents: 465, allergens: ['gluten', 'sésame'] },
  { id: 'pain-noix', name: 'Pain aux noix', description: 'Pour le fromage, surtout.', category: 'pains', priceCents: 540, allergens: ['gluten', 'fruits à coque'], availability: 'Le week-end' },
  { id: 'pain-chocolat', name: 'Pain au chocolat', description: 'Deux barres, jusqu’aux bords.', category: 'viennoiseries', priceCents: 145, allergens: ['gluten', 'lait', 'œufs'] },
  { id: 'chausson-pommes', name: 'Chausson aux pommes', description: 'Compote maison, pommes de la région.', category: 'viennoiseries', priceCents: 230, allergens: ['gluten', 'lait', 'œufs'] },
  { id: 'croissant-amandes', name: 'Croissant aux amandes', description: 'La seconde vie du croissant de la veille.', category: 'viennoiseries', priceCents: 260, allergens: ['gluten', 'lait', 'œufs', 'fruits à coque'] },
  { id: 'brioche', name: 'Brioche tressée', description: 'Pur beurre, pour quatre.', category: 'viennoiseries', priceCents: 690, allergens: ['gluten', 'lait', 'œufs'], availability: 'Le week-end' },
  { id: 'far-breton', name: 'Far breton', description: 'Aux pruneaux, vendu à la part.', category: 'patisseries', priceCents: 290, allergens: ['gluten', 'lait', 'œufs'] },
  { id: 'gateau-breton', name: 'Gâteau breton', description: 'Épais, fourré au caramel.', category: 'patisseries', priceCents: 1280, allergens: ['gluten', 'lait', 'œufs'] },
  { id: 'tarte-citron', name: 'Tartelette au citron', description: 'Très citron, peu sucrée.', category: 'patisseries', priceCents: 390, allergens: ['gluten', 'lait', 'œufs'] },
  { id: 'jambon-beurre', name: 'Jambon-beurre', description: 'Tradition, jambon blanc, beurre demi-sel.', category: 'sale', priceCents: 480, allergens: ['gluten', 'lait'], availability: 'De 11 h à 14 h' },
  { id: 'quiche-poireaux', name: 'Quiche aux poireaux', description: 'Pâte brisée, poireaux fondus.', category: 'sale', priceCents: 450, allergens: ['gluten', 'lait', 'œufs'], availability: 'De 11 h à 14 h' },
  { id: 'focaccia', name: 'Focaccia aux légumes', description: 'Huile d’olive, légumes rôtis.', category: 'sale', priceCents: 490, allergens: ['gluten'], availability: 'De 11 h à 14 h' },
  { id: 'croque', name: 'Croque au pain de campagne', description: 'Béchamel, comté, jambon.', category: 'sale', priceCents: 590, allergens: ['gluten', 'lait'], availability: 'De 11 h à 14 h' },
];

const PRODUCT_BY_ID = new Map(PRODUCTS.map((product) => [product.id, product]));

export function findProduct(id: string): Product | undefined {
  return PRODUCT_BY_ID.get(id);
}
