import { SHOP } from '../data/shop';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.name}>{SHOP.name}</p>
      <div className={styles.columns}>
        <address>
          {SHOP.street}<br />{SHOP.city}<br />
          <a href={SHOP.phoneHref}>{SHOP.phone}</a>
        </address>
        <p>Du mardi au dimanche, de 7 h à 20 h.<br />Fermé le lundi.</p>
        <p className={styles.demo}>
          Maquette de démonstration. Les recettes, prix, allergènes, horaires et avis sont des exemples à valider avec la boulangerie.
          Les réservations ne sont pas transmises.
        </p>
      </div>
    </footer>
  );
}
