import { Dialog } from '@base-ui/react/dialog';
import { XIcon } from '@phosphor-icons/react/dist/csr/X';
import { useState } from 'react';
import { cookieThumb, productImage } from '../../assets/images';
import { Button } from '../../components/Button';
import { Price } from '../../components/Price';
import { QuantityStepper } from '../../components/QuantityStepper';
import { findProduct } from '../../data/products';
import { cartTotal, describeLine, MAX_QUANTITY, useCartStore, type CartItem } from '../../stores/cart';
import { useFlavorStore } from '../../stores/flavor';
import { PickupForm, type Pickup } from './PickupForm';
import styles from './CartDrawer.module.css';

function lineImage(item: CartItem): string | null {
  switch (item.kind) {
    case 'cookie':
      return cookieThumb(item.flavorId);
    case 'box':
      return item.picks[0] ? cookieThumb(item.picks[0]) : null;
    case 'product': {
      const image = findProduct(item.productId)?.image;
      return image ? productImage(image) : null;
    }
  }
}

export default function CartDrawer() {
  const { lines, isOpen, setOpen, setQuantity, clear } = useCartStore();
  // Rendered in a portal, outside the element that carries the page colour.
  const flavorId = useFlavorStore((state) => state.flavorId);
  const [confirmed, setConfirmed] = useState<Pickup | null>(null);
  const total = cartTotal(lines);

  function confirm(pickup: Pickup) {
    setConfirmed(pickup);
    clear();
  }

  function close() {
    setOpen(false);
  }

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={setOpen}
      onOpenChangeComplete={(open) => {
        if (!open) setConfirmed(null);
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup className={styles.drawer} data-flavor={flavorId}>
          <header className={styles.header}>
            <Dialog.Title className={styles.title}>{confirmed ? 'C’est noté' : 'Votre panier'}</Dialog.Title>
            <Dialog.Close className={styles.close} aria-label="Fermer le panier"><XIcon weight="bold" aria-hidden /></Dialog.Close>
          </header>

          {confirmed ? (
            <div className={styles.confirmation}>
              <p>Votre numéro à donner en boutique&nbsp;:</p>
              <p className={styles.ticket}>{confirmed.reference}</p>
              <p><strong>{confirmed.dayLabel} à {confirmed.slotLabel}</strong><br />au nom de {confirmed.name}. Vous réglez sur place.</p>
              <p className={styles.demo}>Ceci est une maquette&nbsp;: aucune commande n’a été transmise à la boulangerie.</p>
              <Button onClick={close}>Revenir au site</Button>
            </div>
          ) : lines.length === 0 ? (
            <div className={styles.empty}>
              <p>Votre panier est vide. Une boîte de six fait un bon début.</p>
              <Button
                onClick={() => {
                  close();
                  document.getElementById('boite')?.scrollIntoView();
                }}
              >
                Composer une boîte
              </Button>
            </div>
          ) : (
            <div className={styles.body}>
              <ul className={styles.lines}>
                {lines.map((line) => {
                  const details = describeLine(line.item);
                  const image = lineImage(line.item);
                  return (
                    <li key={line.id}>
                      <span className={styles.thumb}>{image ? <img src={image} alt="" /> : null}</span>
                      <div>
                        <strong>{details.name}</strong>
                        {details.detail ? <span>{details.detail}</span> : null}
                        <span className={styles.linePrice}><Price cents={details.unitCents * line.quantity} /></span>
                      </div>
                      <QuantityStepper label={details.name} value={line.quantity} max={MAX_QUANTITY} onChange={(value) => setQuantity(line.id, value)} />
                    </li>
                  );
                })}
              </ul>
              <p className={styles.total}><span>Total</span><Price cents={total} /></p>
              <PickupForm onConfirm={confirm} />
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
