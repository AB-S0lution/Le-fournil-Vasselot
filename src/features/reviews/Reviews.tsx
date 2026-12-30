import { RATING, REVIEWS } from '../../data/shop';
import styles from './Reviews.module.css';

export function Reviews() {
  return (
    <section id="avis" className={styles.reviews} aria-labelledby="avis-titre">
      <div className={styles.score}>
        <h2 id="avis-titre">{RATING.score} sur 5</h2>
        <p>d’après plus de {RATING.count} avis en ligne. L’affluence est réelle, passez plutôt tôt.</p>
        <p className={styles.notice}>Les citations sont des exemples écrits pour la maquette, à remplacer par de vrais avis.</p>
      </div>
      <ul className={styles.quotes}>
        {REVIEWS.map((review) => (
          <li key={review.author}>
            <figure>
              <blockquote>«&nbsp;{review.quote}&nbsp;»</blockquote>
              <figcaption><strong>{review.author}</strong> {review.context}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
