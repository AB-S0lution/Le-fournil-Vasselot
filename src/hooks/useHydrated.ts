import { useSyncExternalStore } from 'react';

const subscribe = () => () => undefined;

/** False in the pre-rendered HTML and during hydration, true right after. */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
