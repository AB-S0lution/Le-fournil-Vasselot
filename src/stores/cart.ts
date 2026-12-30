import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { findProduct } from '../data/products';
import { getFlavor } from '../data/flavors';
import type { FlavorId } from '../data/types';
import { BOX_PRICES, describeBox, type BoxSize } from '../lib/box';

export type CartItem =
  | { kind: 'product'; productId: string }
  | { kind: 'cookie'; flavorId: FlavorId }
  | { kind: 'box'; size: BoxSize; picks: readonly FlavorId[] };

export interface CartLine {
  id: string;
  item: CartItem;
  quantity: number;
}

export const MAX_QUANTITY = 24;

function lineId(item: CartItem): string {
  switch (item.kind) {
    case 'product':
      return `product:${item.productId}`;
    case 'cookie':
      return `cookie:${item.flavorId}`;
    case 'box':
      return `box:${item.size}:${item.picks.toSorted().join(',')}`;
  }
}

export interface LineDetails {
  name: string;
  detail: string;
  unitCents: number;
}

export function describeLine(item: CartItem): LineDetails {
  switch (item.kind) {
    case 'product': {
      const product = findProduct(item.productId);
      return { name: product?.name ?? 'Produit retiré', detail: product?.availability ?? '', unitCents: product?.priceCents ?? 0 };
    }
    case 'cookie': {
      const flavor = getFlavor(item.flavorId);
      return { name: `Cookie ${flavor.shortName.toLowerCase()}`, detail: `${flavor.weightGrams} g`, unitCents: flavor.priceCents };
    }
    case 'box':
      return { name: `Boîte de ${item.size} cookies`, detail: describeBox(item.picks), unitCents: BOX_PRICES[item.size] };
  }
}

export function cartTotal(lines: readonly CartLine[]): number {
  return lines.reduce((sum, line) => sum + describeLine(line.item).unitCents * line.quantity, 0);
}

export function cartCount(lines: readonly CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

interface CartState {
  lines: readonly CartLine[];
  isOpen: boolean;
  add: (item: CartItem) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  setOpen: (isOpen: boolean) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      add: (item) =>
        set(({ lines }) => {
          const id = lineId(item);
          const existing = lines.some((line) => line.id === id);
          return {
            lines: existing
              ? lines.map((line) => (line.id === id ? { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) } : line))
              : [...lines, { id, item, quantity: 1 }],
          };
        }),
      setQuantity: (id, quantity) =>
        set(({ lines }) => ({
          lines:
            quantity < 1
              ? lines.filter((line) => line.id !== id)
              : lines.map((line) => (line.id === id ? { ...line, quantity: Math.min(quantity, MAX_QUANTITY) } : line)),
        })),
      clear: () => set({ lines: [] }),
      setOpen: (isOpen) => set({ isOpen }),
    }),
    {
      name: 'fournil-panier',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ lines }) => ({ lines }),
      // The page is pre-rendered with an empty basket; main.tsx restores it after hydration.
      skipHydration: true,
    },
  ),
);
