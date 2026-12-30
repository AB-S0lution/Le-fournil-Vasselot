import { useId } from 'react';
import { cookieHalf, cookieImage, cookieThumb, preloadImage } from '../assets/images';
import { FLAVORS } from '../data/flavors';
import type { FlavorId } from '../data/types';
import { useFlavorStore } from '../stores/flavor';
import styles from './FlavorPicker.module.css';

function preloadFlavor(id: FlavorId) {
  preloadImage(cookieImage(id));
  preloadImage(cookieHalf(id, 'gauche'));
  preloadImage(cookieHalf(id, 'droite'));
}

function centerOf(element: HTMLElement) {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

/** Radio group of cookies. Arrow keys work because these are native radio inputs. */
export function FlavorPicker({ legend }: { legend: string }) {
  const name = useId();
  const flavorId = useFlavorStore((state) => state.flavorId);
  const select = useFlavorStore((state) => state.select);

  return (
    <fieldset className={styles.picker}>
      <legend className="visually-hidden">{legend}</legend>
      {FLAVORS.map((flavor) => (
        <label key={flavor.id} className={styles.option}>
          <input
            type="radio"
            name={name}
            value={flavor.id}
            checked={flavor.id === flavorId}
            onPointerEnter={() => preloadFlavor(flavor.id)}
            onFocus={() => preloadFlavor(flavor.id)}
            onChange={(event) => select(flavor.id, centerOf(event.currentTarget))}
          />
          <img src={cookieThumb(flavor.id)} alt="" width={160} height={160} />
          <span>{flavor.shortName}</span>
        </label>
      ))}
    </fieldset>
  );
}
