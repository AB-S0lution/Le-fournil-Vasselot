import clsx from 'clsx';
import { BATCHES, SHOP } from '../../data/shop';
import { useShopTime } from '../../hooks/useShopTime';
import { formatClock, formatDuration } from '../../lib/format';
import { getNextBatch, getStatus } from '../../lib/schedule';
import styles from './Batches.module.css';

const DAY_LENGTH = SHOP.closesAt - SHOP.opensAt;
const position = (minutes: number) => `${(((minutes - SHOP.opensAt) / DAY_LENGTH) * 100).toFixed(2)}%`;

export function Batches() {
  const time = useShopTime();
  const next = time ? getNextBatch(time) : null;
  const open = time ? getStatus(time).open : false;

  return (
    <section id="fournees" className={styles.batches} aria-labelledby="fournees-titre">
      <h2 id="fournees-titre">
        {next === null
          ? 'Ce qui sort du four, heure par heure'
          : next.inMinutes === null
            ? `${next.batch.label} ${next.when} à ${formatClock(next.batch.at)}`
            : `${next.batch.label} dans ${formatDuration(next.inMinutes)}`}
      </h2>
      <p className={styles.intro}>La journée du four, de la première fournée à la dernière. Venez au bon moment, c’est encore chaud.</p>
      <ol className={styles.line}>
        {BATCHES.map((batch) => (
          <li
            key={batch.at}
            className={clsx(styles.batch, open && time && batch.at <= time.minutes && styles.done, batch === next?.batch && styles.next)}
            style={{ '--at': position(batch.at) } as React.CSSProperties}
          >
            <time dateTime={`${String(Math.floor(batch.at / 60)).padStart(2, '0')}:${String(batch.at % 60).padStart(2, '0')}`}>{formatClock(batch.at)}</time>
            <strong>{batch.label}</strong>
            <span>{batch.detail}</span>
          </li>
        ))}
        {open && time ? (
          <li className={styles.now} style={{ '--at': position(time.minutes) } as React.CSSProperties}>
            <span>Maintenant</span>
          </li>
        ) : null}
      </ol>
    </section>
  );
}
