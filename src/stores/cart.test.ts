import { beforeEach, expect, it } from 'vitest';
import { cartCount, cartTotal, MAX_QUANTITY, useCartStore } from './cart';

const cart = () => useCartStore.getState();

beforeEach(() => cart().clear());

it('merges identical items, including boxes filled in a different order', () => {
  cart().add({ kind: 'box', size: 4, picks: ['caramel', 'chocolat', 'caramel', 'pistache'] });
  cart().add({ kind: 'box', size: 4, picks: ['pistache', 'caramel', 'caramel', 'chocolat'] });
  expect(cart().lines).toHaveLength(1);
  expect(cartCount(cart().lines)).toBe(2);
  expect(cartTotal(cart().lines)).toBe(2180);
});

it('removes a line at zero and caps the quantity', () => {
  cart().add({ kind: 'product', productId: 'croissant' });
  cart().setQuantity('product:croissant', 999);
  expect(cartCount(cart().lines)).toBe(MAX_QUANTITY);
  cart().setQuantity('product:croissant', 0);
  expect(cart().lines).toEqual([]);
});
