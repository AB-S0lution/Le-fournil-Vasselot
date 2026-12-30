import { useSyncExternalStore } from 'react';
import { toShopTime, type ShopTime } from '../lib/schedule';

const REFRESH_MS = 15_000;

let snapshot: ShopTime | null = null;

function read(): ShopTime {
  const next = toShopTime(new Date());
  if (snapshot?.day !== next.day || snapshot.minutes !== next.minutes) snapshot = next;
  return snapshot;
}

function subscribe(onChange: () => void): () => void {
  const timer = setInterval(onChange, REFRESH_MS);
  return () => clearInterval(timer);
}

/** Shop clock in Paris time. Null while pre-rendering, since build time is not visit time. */
export function useShopTime(): ShopTime | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
