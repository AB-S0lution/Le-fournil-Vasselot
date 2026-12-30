import type { FlavorId, ProductImage } from '../data/types';

const files = import.meta.glob<string>('./images/*.webp', { eager: true, import: 'default', query: '?url' });

function image(name: string): string {
  const url = files[`./images/${name}.webp`];
  if (!url) throw new Error(`Missing image: ${name}.webp`);
  return url;
}

export type BiteCount = 0 | 1 | 2 | 3;

export const cookieImage = (id: FlavorId, bites: BiteCount = 0) => image(`${id}-${bites}`);
export const cookieThumb = (id: FlavorId) => image(`${id}-mini`);
export const cookieHalf = (id: FlavorId, side: 'gauche' | 'droite') => image(`${id}-${side}`);
export const productImage = (id: ProductImage) => image(`p-${id}`);

export function preloadImage(src: string): void {
  new Image().src = src;
}
