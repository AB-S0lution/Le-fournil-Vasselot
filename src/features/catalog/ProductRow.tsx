import { PlusIcon } from '@phosphor-icons/react/dist/csr/Plus';
import type { Product } from '../../data/types';
import { formatPrice } from '../../lib/format';
import { useAddProduct } from './useAddProduct';
import styles from './Catalog.module.css';

export function ProductRow({ product }: { product: Product }) {
  const addToCart = useAddProduct(product);
  return (
    <li className={styles.row}>
      <div>
        <h3>{product.name}</h3>
        <p>{product.description}{product.availability ? ` ${product.availability}.` : ''}</p>
      </div>
      <span className={styles.rowPrice}>{formatPrice(product.priceCents)}</span>
      <button type="button" className={styles.rowAdd} onClick={addToCart} aria-label={`Ajouter ${product.name} au panier`}>
        <PlusIcon weight="bold" aria-hidden />
      </button>
    </li>
  );
}
