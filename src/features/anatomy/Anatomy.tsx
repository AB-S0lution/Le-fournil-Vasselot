import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { toast } from 'sonner';
import { cookieHalf, cookieImage } from '../../assets/images';
import { Button } from '../../components/Button';
import { FlavorPicker } from '../../components/FlavorPicker';
import { getFlavor } from '../../data/flavors';
import { formatPrice } from '../../lib/format';
import { useCartStore } from '../../stores/cart';
import { useFlavorStore } from '../../stores/flavor';
import styles from './Anatomy.module.css';

/** The whole cookie gives way to its two halves as you scroll, and the recipe sits in the gap. */
export function Anatomy() {
  const flavor = getFlavor(useFlavorStore((state) => state.flavorId));
  const add = useCartStore((state) => state.add);
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 0.55', 'end end'] });

  // 1 while the halves touch, 0 once they are apart. Numbers only: Motion cannot tween a var().
  const closed = useTransform(scrollYProgress, [0.37, 0.74], [0.92, 0]);
  const wholeOpacity = useTransform(scrollYProgress, [0.38, 0.405], [1, 0]);
  const halfOpacity = useTransform(scrollYProgress, [0.37, 0.39], [0, 1]);
  const left = useMotionTemplate`translateX(calc(var(--joined) * ${closed})) rotate(calc(var(--tilt) * ${closed}))`;
  const right = useMotionTemplate`translateX(calc(var(--joined) * ${closed} * -1)) rotate(calc(var(--tilt) * ${closed} * -1))`;
  const recipe = useTransform(scrollYProgress, [0.55, 0.78], [0, 1]);

  function addCookie() {
    add({ kind: 'cookie', flavorId: flavor.id });
    toast(`Cookie ${flavor.shortName.toLowerCase()} ajouté au panier`);
  }

  return (
    <section id="cookies" className={styles.anatomy} aria-labelledby="cookies-titre">
      <div ref={track} className={styles.track}>
        <div className={styles.stage}>
          <motion.img className={styles.whole} style={{ opacity: wholeOpacity }} src={cookieImage(flavor.id, 0)} alt="" width={900} height={900} />
          <motion.img className={styles.left} style={{ transform: left, opacity: halfOpacity }} src={cookieHalf(flavor.id, 'gauche')} alt={`Moitié gauche du cookie ${flavor.name.toLowerCase()}, cassé en deux`} width={961} height={569} />
          <motion.img className={styles.right} style={{ transform: right, opacity: halfOpacity }} src={cookieHalf(flavor.id, 'droite')} alt="" width={986} height={567} />
          <motion.div className={styles.recipe} style={{ opacity: recipe }}>
            <h2 id="cookies-titre">{flavor.name}</h2>
            <ul className={styles.ingredients}>
              {flavor.ingredients.map((ingredient) => (
                <li key={ingredient.name}>
                  <strong>{ingredient.name}</strong>
                  <span>{ingredient.detail}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.story}>
          <p className={styles.tagline}>{flavor.tagline}</p>
          <p>{flavor.story}</p>
          <Button onClick={addCookie}>Ajouter au panier, {formatPrice(flavor.priceCents)}</Button>
        </div>
        <dl className={styles.facts}>
          <div><dt>Poids</dt><dd>{flavor.weightGrams} g</dd></div>
          <div><dt>Au four</dt><dd>{flavor.bake.minutes} min à {flavor.bake.celsius} °C</dd></div>
          <div><dt>Texture</dt><dd>{flavor.texture}</dd></div>
          <div><dt>Notre conseil</dt><dd>{flavor.tip}</dd></div>
          <div className={styles.allergens}><dt>Allergènes</dt><dd>{flavor.allergens.join(', ')}{flavor.vegan ? '. Recette vegan.' : '.'}</dd></div>
        </dl>
        <div className={styles.switch}>
          <h3>Ouvrir un autre cookie</h3>
          <FlavorPicker legend="Cookie détaillé" />
        </div>
      </div>
    </section>
  );
}
