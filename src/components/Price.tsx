import NumberFlow from '@number-flow/react';

const FORMAT = { style: 'currency', currency: 'EUR' } as const;

/** A price whose digits roll when it changes. */
export function Price({ cents }: { cents: number }) {
  return <NumberFlow value={cents / 100} locales="fr-FR" format={FORMAT} willChange />;
}
