import { FLAVORS } from '../data/flavors';
import type { FlavorId } from '../data/types';

export const BOX_SIZES = [4, 6, 12] as const;
export type BoxSize = (typeof BOX_SIZES)[number];

export const BOX_PRICES: Readonly<Record<BoxSize, number>> = { 4: 1090, 6: 1550, 12: 2900 };

export type FlavorCounts = Partial<Record<FlavorId, number>>;

export function countFlavors(picks: readonly FlavorId[]): FlavorCounts {
  const counts: FlavorCounts = {};
  for (const id of picks) counts[id] = (counts[id] ?? 0) + 1;
  return counts;
}

export function describeBox(picks: readonly FlavorId[]): string {
  const counts = countFlavors(picks);
  return FLAVORS.flatMap((flavor) => {
    const count = counts[flavor.id];
    return count ? [`${count} ${flavor.shortName.toLowerCase()}`] : [];
  }).join(', ');
}

/** Fills the free places, always reaching for the flavour the box has least of. */
export function fillBox(
  picks: readonly FlavorId[],
  size: BoxSize,
  random: () => number = Math.random,
): FlavorId[] {
  const filled = [...picks];
  while (filled.length < size) {
    const counts = countFlavors(filled);
    const lowest = Math.min(...FLAVORS.map((flavor) => counts[flavor.id] ?? 0));
    const candidates = FLAVORS.filter((flavor) => (counts[flavor.id] ?? 0) === lowest);
    const choice = candidates[Math.floor(random() * candidates.length)];
    if (!choice) break;
    filled.push(choice.id);
  }
  return filled;
}
