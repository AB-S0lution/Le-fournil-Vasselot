import { describe, expect, it } from 'vitest';
import { FLAVORS } from '../data/flavors';
import { BOX_PRICES, BOX_SIZES, countFlavors, describeBox, fillBox } from './box';

describe('fillBox', () => {
  it('keeps the picks already made and fills to size', () => {
    const box = fillBox(['caramel', 'caramel'], 6, () => 0);
    expect(box).toHaveLength(6);
    expect(box.slice(0, 2)).toEqual(['caramel', 'caramel']);
  });

  it('spreads flavours evenly', () => {
    expect(Object.values(countFlavors(fillBox([], 12)))).toEqual([2, 2, 2, 2, 2, 2]);
  });
});

it('describes a box in menu order', () => {
  expect(describeBox(['chocolat', 'caramel', 'chocolat'])).toBe('1 caramel, 2 chocolat');
});

it('always makes a box cheaper than its cheapest cookies bought one by one', () => {
  const cheapest = Math.min(...FLAVORS.map((flavor) => flavor.priceCents));
  for (const size of BOX_SIZES) expect(BOX_PRICES[size]).toBeLessThan(cheapest * size);
});
