import { create } from 'zustand';
import type { FlavorId } from '../data/types';

interface Point {
  x: number;
  y: number;
}

interface FlavorState {
  flavorId: FlavorId;
  /** Where on screen the choice was made, so the new colour can spread from there. */
  origin: Point | null;
  select: (id: FlavorId, origin: Point) => void;
}

/** The flavour on display: it drives the hero, the recipe section and the page colour. */
export const useFlavorStore = create<FlavorState>()((set) => ({
  flavorId: 'caramel',
  origin: null,
  select: (flavorId, origin) => set({ flavorId, origin }),
}));
