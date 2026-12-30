import clsx from 'clsx';
import { AnimatePresence, motion } from 'motion/react';
import { cookieThumb } from '../../assets/images';
import { getFlavor } from '../../data/flavors';
import { SHOP } from '../../data/shop';
import type { FlavorId } from '../../data/types';
import type { BoxSize } from '../../lib/box';
import styles from './CookieBox.module.css';

export interface PlacedCookie {
  key: number;
  flavorId: FlavorId;
  angle: number;
}

interface CookieBoxProps {
  size: BoxSize;
  cookies: readonly PlacedCookie[];
  closed: boolean;
  onRemove: (key: number) => void;
}

export function CookieBox({ size, cookies, closed, onRemove }: CookieBoxProps) {
  return (
    <div className={styles.scene}>
      <div className={styles.box} data-size={size}>
        <ol className={styles.tray}>
          {Array.from({ length: size }, (_, index) => {
            const cookie = cookies[index];
            return (
              <li key={index} className={styles.slot}>
                <AnimatePresence initial={false}>
                  {cookie ? (
                    <motion.button
                      key={cookie.key}
                      type="button"
                      className={styles.cookie}
                      disabled={closed}
                      aria-label={`Retirer le cookie ${getFlavor(cookie.flavorId).shortName.toLowerCase()}, place ${index + 1}`}
                      onClick={() => onRemove(cookie.key)}
                      initial={{ y: -110, scale: 1.35, rotate: cookie.angle - 70, opacity: 0 }}
                      animate={{ y: 0, scale: 1, rotate: cookie.angle, opacity: 1 }}
                      exit={{ y: -50, scale: 1.1, opacity: 0, transition: { duration: 0.16 } }}
                      transition={{ type: 'spring', duration: 0.55, bounce: 0.28, opacity: { duration: 0.12 }, delay: (index % 4) * 0.03 }}
                    >
                      <img src={cookieThumb(cookie.flavorId)} alt="" width={160} height={160} draggable={false} />
                    </motion.button>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
        <div className={clsx(styles.lid, closed && styles.closed)} aria-hidden="true">
          <span>{SHOP.name}</span>
        </div>
      </div>
    </div>
  );
}
