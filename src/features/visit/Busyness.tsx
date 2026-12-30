import { useId, useState } from 'react';
import { BUSYNESS, SHOP, WEEK } from '../../data/shop';
import type { Weekday } from '../../data/types';
import { isOpenDay } from '../../lib/schedule';
import styles from './Busyness.module.css';

const FIRST_HOUR = SHOP.opensAt / 60;
const OPEN_DAYS = WEEK.filter(({ day }) => isOpenDay(day));
const DEFAULT_DAY: Weekday = 2;

interface BusynessProps {
  today: Weekday | null;
  hour: number | null;
}

/** Start of the quietest pair of hours, leaving out the first and last hour of the day. */
function quietestHour(levels: readonly number[]): number {
  let best = 1;
  for (let i = 1; i < levels.length - 2; i += 1) {
    const sum = (levels[i] ?? 0) + (levels[i + 1] ?? 0);
    if (sum < (levels[best] ?? 0) + (levels[best + 1] ?? 0)) best = i;
  }
  return FIRST_HOUR + best;
}

export function Busyness({ today, hour }: BusynessProps) {
  const [picked, setPicked] = useState<Weekday | null>(null);
  const name = useId();
  const day = picked ?? (today !== null && isOpenDay(today) ? today : DEFAULT_DAY);
  const levels = BUSYNESS[day];
  const quiet = quietestHour(levels);
  const dayName = WEEK.find((entry) => entry.day === day)?.label.toLowerCase() ?? '';

  return (
    <div className={styles.busyness}>
      <h3>Quand passer&nbsp;?</h3>
      <p>Le {dayName}, le plus calme est entre {quiet} h et {quiet + 2} h.</p>
      <fieldset className={styles.days}>
        <legend className="visually-hidden">Jour affiché</legend>
        {OPEN_DAYS.map((entry) => (
          <label key={entry.day}>
            <input type="radio" name={name} checked={entry.day === day} onChange={() => setPicked(entry.day)} aria-label={entry.label} />
            <span>{entry.short}</span>
          </label>
        ))}
      </fieldset>
      <ol className={styles.chart} aria-label={`Affluence le ${dayName}, heure par heure`}>
        {levels.map((level, index) => {
          const at = FIRST_HOUR + index;
          return (
            <li key={at} data-now={day === today && at === hour} data-quiet={at === quiet || at === quiet + 1}>
              <span className={styles.bar} style={{ transform: `scaleY(${level / 100})` }} />
              <span className={styles.hour} aria-hidden="true">{index % 3 === 0 ? `${at} h` : ''}</span>
              <span className="visually-hidden">{at} h : {level > 70 ? 'forte affluence' : level > 40 ? 'du monde' : 'calme'}</span>
            </li>
          );
        })}
      </ol>
      <p className={styles.note}>Affluence d’exemple pour la maquette.</p>
    </div>
  );
}
