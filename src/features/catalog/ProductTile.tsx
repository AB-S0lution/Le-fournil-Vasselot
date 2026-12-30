import { PlusIcon } from '@phosphor-icons/react/dist/csr/Plus';
import { motion } from 'motion/react';
import type { Ref } from 'react';
import { productImage } from '../../assets/images';
import type { FlavorId, Product, ProductImage } from '../../data/types';
import { formatPrice } from '../../lib/format';
import { useAddProduct } from './useAddProduct';
import styles from './Catalog.module.css';

/** Each signature product borrows one of the six printed colours. */
const TILE_COLOR: Record<ProductImage, FlavorId> = {
  galette: 'caramel',
  croissant: 'cacahuete',
  canele: 'chocolat',
  kouign: 'pistache',
  baguette: 'speculoos',
  boule: 'sarrasin',
};

export function ProductTile({ product, ref }: { product: Product; ref?: Ref<HTMLLIElement> }) {
  const addToCart = useAddProduct(product);
  if (!product.image) return null;

  return (
    <motion.li
      ref={ref}
      layout
      className={styles.tile}
      data-flavor={TILE_COLOR[product.image]}
      data-product={product.image}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
    >
      <img src={productImage(product.image)} alt={product.name} loading="lazy" />
      <div className={styles.tileText}>
        <h3>{product.name}</h3>
        <p>{product.description}{product.availability ? ` ${product.availability}.` : ''}</p>
      </div>
      <button type="button" className={styles.tileAdd} onClick={addToCart} aria-label={`Ajouter ${product.name} au panier, ${formatPrice(product.priceCents)}`}>
        {formatPrice(product.priceCents)}
        <PlusIcon weight="bold" aria-hidden />
      </button>
    </motion.li>
  );
}
