import { ButtonLink } from '../../components/Button';
import { SHOP, WEEK } from '../../data/shop';
import { useShopTime } from '../../hooks/useShopTime';
import { formatClock } from '../../lib/format';
import { getStatus, isOpenDay } from '../../lib/schedule';
import { Busyness } from './Busyness';
import styles from './Visit.module.css';

export function Visit() {
  const time = useShopTime();

  return (
    <section id="infos" className={styles.visit} aria-labelledby="infos-titre">
      <div className={styles.info}>
        <h2 id="infos-titre">Venir nous voir</h2>
        <address>
          {SHOP.street}<br />{SHOP.city}<br />
          <a href={SHOP.phoneHref}>{SHOP.phone}</a>
        </address>
        <ButtonLink href={SHOP.directionsUrl} target="_blank" rel="noopener">Itinéraire</ButtonLink>

        <div className={styles.hours}>
          <h3>Horaires</h3>
          {time ? <p>{getStatus(time).label}.</p> : null}
          <table>
            <tbody>
              {WEEK.map(({ day, label }) => (
                <tr key={day} aria-current={time?.day === day ? 'date' : undefined}>
                  <th scope="row">{label}</th>
                  <td>{isOpenDay(day) ? `${formatClock(SHOP.opensAt)} à ${formatClock(SHOP.closesAt)}` : 'Fermé'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.note}>Horaires relevés dans des annuaires, à confirmer avec la boulangerie.</p>
        </div>
      </div>

      <div className={styles.side}>
        <Busyness today={time?.day ?? null} hour={time ? Math.floor(time.minutes / 60) : null} />
        <iframe className={styles.map} title={`Carte : ${SHOP.name}, ${SHOP.street}, Rennes`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={SHOP.mapEmbedUrl} />
      </div>
    </section>
  );
}
