import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useRef, useState, type PointerEvent } from 'react';
import type { BiteCount } from '../../assets/images';
import { ButtonLink } from '../../components/Button';
import { FlavorPicker } from '../../components/FlavorPicker';
import { getFlavor } from '../../data/flavors';
import { useFlavorStore } from '../../stores/flavor';
import { BiteableCookie } from './BiteableCookie';
import { ColorField } from './ColorField';
import { CrumbCanvas, type CrumbHandle } from './CrumbCanvas';
import styles from './Hero.module.css';

const TILT_DEGREES = 9;
const TILT_SPRING = { stiffness: 120, damping: 16, mass: 0.6 };

const HINTS: Record<BiteCount, string> = {
  0: 'Touchez le cookie pour croquer.',
  1: 'Encore une bouchée\u00a0?',
  2: 'Il en reste un peu.',
  3: 'Presque fini. Touchez pour en reprendre un.',
};

export function Hero() {
  const flavor = getFlavor(useFlavorStore((state) => state.flavorId));
  const reduceMotion = useReducedMotion();
  const crumbs = useRef<CrumbHandle>(null);
  const [round, setRound] = useState(0);
  const cookieKey = `${flavor.id}-${round}`;
  // Bites belong to one cookie: a new cookie starts whole.
  const [bitten, setBitten] = useState<{ key: string; bites: BiteCount }>({ key: cookieKey, bites: 0 });
  const bites = bitten.key === cookieKey ? bitten.bites : 0;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-TILT_DEGREES, TILT_DEGREES]), TILT_SPRING);
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [TILT_DEGREES, -TILT_DEGREES]), TILT_SPRING);

  function tilt(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - box.left) / box.width) * 2 - 1);
    pointerY.set(((event.clientY - box.top) / box.height) * 2 - 1);
  }

  function level() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section id="accueil" className={styles.hero} aria-labelledby="titre" onPointerMove={tilt} onPointerLeave={level}>
      <ColorField />
      <CrumbCanvas ref={crumbs} />
      <div className={styles.copy}>
        <h1 id="titre">Les cookies de la rue Vasselot</h1>
        <p className={styles.lede}>
          Boulangerie-pâtisserie à Rennes. Choisissez votre saveur, le pain est juste à côté.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="#boite">Composer une boîte</ButtonLink>
          <ButtonLink href="#infos" variant="plain">Voir les horaires</ButtonLink>
        </div>
      </div>
      <div className={styles.stage}>
        <motion.div className={styles.tilt} style={{ rotateX, rotateY }}>
          <AnimatePresence mode="wait" initial={false}>
            <BiteableCookie
              key={cookieKey}
              flavor={flavor}
              onBite={(count, x, y) => {
                setBitten({ key: cookieKey, bites: count });
                if (!reduceMotion) crumbs.current?.burst(x, y, flavor.crumbs);
              }}
              onFinish={() => setRound((value) => value + 1)}
            />
          </AnimatePresence>
        </motion.div>
        <p className={styles.hint} aria-live="polite">
          <strong>{flavor.name}.</strong> {HINTS[bites]}
        </p>
      </div>
      <div className={styles.picker}>
        <FlavorPicker legend="Saveur affichée" />
      </div>
    </section>
  );
}
