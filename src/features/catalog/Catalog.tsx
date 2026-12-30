import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import { Button } from '../../components/Button';
import { CATEGORIES, FILTERABLE_ALLERGENS, PRODUCTS } from '../../data/products';
import type { Allergen, ProductCategory } from '../../data/types';
import { plural } from '../../lib/format';
import { ProductRow } from './ProductRow';
import { ProductTile } from './ProductTile';
import styles from './Catalog.module.css';

type CategoryFilter = ProductCategory | 'tout';

const FILTERS: readonly { id: CategoryFilter; label: string }[] = [{ id: 'tout', label: 'Tout' }, ...CATEGORIES];

export function Catalog() {
  const [category, setCategory] = useState<CategoryFilter>('tout');
  const [avoided, setAvoided] = useState<ReadonlySet<Allergen>>(new Set());
  const name = useId();

  const visible = PRODUCTS.filter(
    (product) => (category === 'tout' || product.category === category) && !product.allergens.some((allergen) => avoided.has(allergen)),
  );
  const tiles = visible.filter((product) => product.image);
  const rows = visible.filter((product) => !product.image);
  const isFiltered = visible.length !== PRODUCTS.length;

  function toggle(allergen: Allergen) {
    setAvoided((current) => {
      const next = new Set(current);
      if (!next.delete(allergen)) next.add(allergen);
      return next;
    });
  }

  function reset() {
    setCategory('tout');
    setAvoided(new Set());
  }

  return (
    <section id="four" className={styles.catalog} aria-labelledby="four-titre">
      <h2 id="four-titre">Et le reste du four</h2>
      <p className={styles.intro}>Une boulangerie avant tout. Le pain, les viennoiseries et les gâteaux bretons sont faits sur place.</p>

      <div className={styles.filters}>
        <fieldset className={styles.categories}>
          <legend className="visually-hidden">Rayon</legend>
          {FILTERS.map((filter) => (
            <label key={filter.id}>
              <input type="radio" name={name} checked={filter.id === category} onChange={() => setCategory(filter.id)} />
              <span>{filter.label}</span>
            </label>
          ))}
        </fieldset>
        <fieldset className={styles.allergens}>
          <legend>Sans</legend>
          {FILTERABLE_ALLERGENS.map((allergen) => (
            <label key={allergen}>
              <input type="checkbox" checked={avoided.has(allergen)} onChange={() => toggle(allergen)} />
              {allergen}
            </label>
          ))}
        </fieldset>
        <p className={styles.count} aria-live="polite">{plural(visible.length, 'produit')}</p>
      </div>

      {visible.length === 0 ? (
        <div className={styles.empty}>
          <p>Rien dans ce rayon avec ces critères. Demandez-nous en boutique, on a parfois une fournée à part.</p>
          <Button variant="outline" onClick={reset}>Tout afficher</Button>
        </div>
      ) : null}

      {tiles.length > 0 ? (
        <ul className={styles.tiles} data-filtered={isFiltered}>
          <AnimatePresence mode="popLayout" initial={false}>
            {tiles.map((product) => <ProductTile key={product.id} product={product} />)}
          </AnimatePresence>
        </ul>
      ) : null}
      {rows.length > 0 ? (
        <motion.ul layout="position" className={styles.rows}>
          {rows.map((product) => <ProductRow key={product.id} product={product} />)}
        </motion.ul>
      ) : null}
    </section>
  );
}
