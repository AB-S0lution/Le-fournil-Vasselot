import { useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { FlavorId } from '../../data/types';
import { useFlavorStore } from '../../stores/flavor';
import styles from './Hero.module.css';

interface Layer {
  key: number;
  flavorId: FlavorId;
}

/** Hero background. A new flavour spreads over the previous one from the point that was pressed. */
export function ColorField() {
  const flavorId = useFlavorStore((state) => state.flavorId);
  const origin = useFlavorStore((state) => state.origin);
  const reduceMotion = useReducedMotion();
  const [layers, setLayers] = useState<readonly Layer[]>([{ key: 0, flavorId }]);

  const top = layers.at(-1);
  if (top && top.flavorId !== flavorId) setLayers([...layers, { key: top.key + 1, flavorId }]);

  function spread(element: HTMLDivElement | null, layer: Layer) {
    if (!element || layer.key === 0 || element.dataset.played) return;
    element.dataset.played = 'true';
    const box = element.getBoundingClientRect();
    const x = (origin?.x ?? box.left + box.width * 0.7) - box.left;
    const y = (origin?.y ?? box.top + box.height * 0.5) - box.top;
    const radius = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
    const frames = reduceMotion
      ? [{ opacity: 0 }, { opacity: 1 }]
      : [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${radius}px at ${x}px ${y}px)` }];
    const animation = element.animate(frames, {
      duration: reduceMotion ? 200 : 750,
      easing: 'cubic-bezier(0.77, 0, 0.175, 1)',
    });
    animation.onfinish = () => setLayers((current) => current.filter((other) => other.key >= layer.key));
  }

  return (
    <div className={styles.field} aria-hidden="true">
      {layers.map((layer) => (
        <div key={layer.key} ref={(element) => spread(element, layer)} data-flavor={layer.flavorId} className={styles.layer} />
      ))}
    </div>
  );
}
