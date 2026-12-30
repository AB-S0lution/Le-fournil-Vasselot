import { motion, useAnimate, useReducedMotion, type Variants } from 'motion/react';
import { useEffect, useState } from 'react';
import { cookieImage, preloadImage, type BiteCount } from '../../assets/images';
import type { Flavor } from '../../data/types';
import styles from './Hero.module.css';

/** Where each bite lands on the artwork, as a share of its width and height. */
const BITE_POINTS = [
  { x: 0.86, y: 0.28 },
  { x: 0.76, y: 0.84 },
  { x: 0.16, y: 0.72 },
] as const;

/** A disc that travels 1.15 times its own width turns by 1.15 / π of a full circle. */
const TRAVEL = 1.15;
const TURN = (TRAVEL / Math.PI) * 360;

const slide: Variants = {
  offstage: { x: `${TRAVEL * 100}%` },
  onstage: { x: '0%', transition: { type: 'spring', duration: 0.9, bounce: 0.22 } },
  gone: { x: `${TRAVEL * 100}%`, transition: { duration: 0.24, ease: [0.55, 0, 0.8, 0.4] } },
};

const roll: Variants = {
  offstage: { rotate: TURN },
  onstage: { rotate: 0, transition: { type: 'spring', duration: 0.9, bounce: 0.22 } },
  gone: { rotate: TURN, transition: { duration: 0.24, ease: [0.55, 0, 0.8, 0.4] } },
};

interface BiteableCookieProps {
  flavor: Flavor;
  onBite: (bites: BiteCount, x: number, y: number) => void;
  onFinish: () => void;
}

export function BiteableCookie({ flavor, onBite, onFinish }: BiteableCookieProps) {
  const [bites, setBites] = useState<BiteCount>(0);
  const [scope, animate] = useAnimate<HTMLButtonElement>();
  const reduceMotion = useReducedMotion();
  const finished = bites === 3;

  useEffect(() => {
    if (bites < 3) preloadImage(cookieImage(flavor.id, (bites + 1) as BiteCount));
  }, [bites, flavor.id]);

  function bite() {
    if (finished) {
      onFinish();
      return;
    }
    const point = BITE_POINTS[bites];
    const box = scope.current.getBoundingClientRect();
    const next = (bites + 1) as BiteCount;
    setBites(next);
    onBite(next, box.left + box.width * point.x, box.top + box.height * point.y);
    if (!reduceMotion) {
      void animate(scope.current, { scale: [1, 0.93, 1.015, 1], rotate: [0, point.x > 0.5 ? 3 : -3, 0] }, { duration: 0.42, ease: 'easeOut' });
    }
  }

  const src = cookieImage(flavor.id, bites);

  return (
    <motion.div className={styles.roller} variants={slide} initial="offstage" animate="onstage" exit="gone">
      <button
        ref={scope}
        type="button"
        className={styles.cookieButton}
        onClick={bite}
        aria-label={finished ? 'Reprendre un cookie' : `Croquer le cookie ${flavor.name.toLowerCase()}`}
      >
        <motion.span className={styles.shadow} variants={roll} aria-hidden="true">
          <img src={src} alt="" width={900} height={900} />
        </motion.span>
        <motion.img
          className={styles.cookie}
          variants={roll}
          src={src}
          alt=""
          width={900}
          height={900}
          fetchPriority="high"
          draggable={false}
        />
      </button>
    </motion.div>
  );
}
