export type FlavorId = 'caramel' | 'cacahuete' | 'speculoos' | 'chocolat' | 'pistache' | 'sarrasin';

export type Allergen = 'gluten' | 'lait' | 'œufs' | 'fruits à coque' | 'arachides' | 'soja' | 'sésame';

export interface Ingredient {
  name: string;
  detail: string;
}

export interface Flavor {
  id: FlavorId;
  name: string;
  shortName: string;
  tagline: string;
  story: string;
  priceCents: number;
  weightGrams: number;
  bake: { minutes: number; celsius: number };
  texture: string;
  tip: string;
  ingredients: readonly Ingredient[];
  allergens: readonly Allergen[];
  vegan?: boolean;
  /** Crumb colours, from palest to darkest, used by the bite effect. */
  crumbs: readonly [string, string, string];
}

export type ProductCategory = 'pains' | 'viennoiseries' | 'patisseries' | 'sale';

export type ProductImage = 'croissant' | 'baguette' | 'canele' | 'kouign' | 'boule' | 'galette';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  priceCents: number;
  allergens: readonly Allergen[];
  image?: ProductImage;
  /** Short availability note, e.g. "Le week-end". */
  availability?: string;
}

export interface Batch {
  /** Minutes since midnight, Paris time. */
  at: number;
  label: string;
  detail: string;
}

export interface Review {
  quote: string;
  author: string;
  context: string;
  flavor?: FlavorId;
}

/** 0 is Sunday, matching Date#getDay. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;
