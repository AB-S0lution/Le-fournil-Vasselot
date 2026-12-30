import { ShuffleIcon } from '@phosphor-icons/react/dist/csr/Shuffle';
import { useEffect, useId, useRef, useState } from 'react';
import { toast } from 'sonner';
import { cookieThumb } from '../../assets/images';
import { Button } from '../../components/Button';
import { Price } from '../../components/Price';
import { QuantityStepper } from '../../components/QuantityStepper';
import { FLAVORS } from '../../data/flavors';
import type { FlavorId } from '../../data/types';
import { BOX_PRICES, BOX_SIZES, countFlavors, fillBox, type BoxSize } from '../../lib/box';
import { plural } from '../../lib/format';
import { useCartStore } from '../../stores/cart';
import { CookieBox, type PlacedCookie } from './CookieBox';
import styles from './BoxBuilder.module.css';

/** Time for the lid to shut and stay readable before a fresh box appears. */
const LID_MS = 1500;

export function BoxBuilder() {
  const [size, setSize] = useState<BoxSize>(6);
  const [cookies, setCookies] = useState<readonly PlacedCookie[]>([]);
  const [closed, setClosed] = useState(false);
  const nextKey = useRef(0);
  const lidTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const sizeName = useId();
  const add = useCartStore((state) => state.add);

  useEffect(() => () => clearTimeout(lidTimer.current), []);

  const picks = cookies.map((cookie) => cookie.flavorId);
  const counts = countFlavors(picks);
  const missing = size - cookies.length;

  function place(flavorId: FlavorId): PlacedCookie {
    nextKey.current += 1;
    return { key: nextKey.current, flavorId, angle: (nextKey.current * 137) % 360 };
  }

  function changeSize(next: BoxSize) {
    setSize(next);
    setCookies((current) => current.slice(0, next));
  }

  function setCount(flavorId: FlavorId, count: number) {
    const current = counts[flavorId] ?? 0;
    if (count > current) {
      if (missing > 0) setCookies([...cookies, place(flavorId)]);
      return;
    }
    const last = cookies.findLast((cookie) => cookie.flavorId === flavorId);
    if (last) remove(last.key);
  }

  function remove(key: number) {
    setCookies((current) => current.filter((cookie) => cookie.key !== key));
  }

  function surprise() {
    setCookies([...cookies, ...fillBox(picks, size).slice(cookies.length).map(place)]);
  }

  function addToCart() {
    add({ kind: 'box', size, picks });
    toast(`Boîte de ${size} ajoutée au panier`);
    setClosed(true);
    lidTimer.current = setTimeout(() => {
      setClosed(false);
      setCookies([]);
    }, LID_MS);
  }

  return (
    <section id="boite" className={styles.builder} aria-labelledby="boite-titre">
      <div className={styles.controls}>
        <h2 id="boite-titre">Composez votre boîte</h2>
        <fieldset className={styles.sizes} disabled={closed}>
          <legend>Combien de cookies&nbsp;?</legend>
          <div>
            {BOX_SIZES.map((option) => (
              <label key={option}>
                <input type="radio" name={sizeName} checked={option === size} onChange={() => changeSize(option)} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <ul className={styles.flavors}>
          {FLAVORS.map((flavor) => {
            const count = counts[flavor.id] ?? 0;
            return (
              <li key={flavor.id}>
                <img src={cookieThumb(flavor.id)} alt="" width={160} height={160} loading="lazy" />
                <span className={styles.flavorName}>{flavor.name}</span>
                <QuantityStepper label={flavor.name} value={count} max={closed ? 0 : count + missing} onChange={(value) => setCount(flavor.id, value)} />
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.preview}>
        <CookieBox size={size} cookies={cookies} closed={closed} onRemove={remove} />
        <div className={styles.summary}>
          <p className={styles.price}><Price cents={BOX_PRICES[size]} /></p>
          <p aria-live="polite">
            {closed ? 'C’est emballé.' : missing > 0 ? `Encore ${plural(missing, 'cookie')} à choisir.` : 'La boîte est pleine.'}
          </p>
        </div>
        <div className={styles.actions}>
          <Button disabled={missing > 0 || closed} onClick={addToCart}>Ajouter au panier</Button>
          <Button variant="outline" disabled={missing === 0 || closed} onClick={surprise}>
            <ShuffleIcon weight="bold" aria-hidden /> Compléter au hasard
          </Button>
          {cookies.length > 0 && !closed ? <Button variant="plain" onClick={() => setCookies([])}>Vider</Button> : null}
        </div>
      </div>
    </section>
  );
}
