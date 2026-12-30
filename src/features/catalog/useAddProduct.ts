import { toast } from 'sonner';
import type { Product } from '../../data/types';
import { useCartStore } from '../../stores/cart';

export function useAddProduct(product: Product): () => void {
  const add = useCartStore((state) => state.add);
  return () => {
    add({ kind: 'product', productId: product.id });
    toast(`${product.name}, ajouté au panier`);
  };
}
