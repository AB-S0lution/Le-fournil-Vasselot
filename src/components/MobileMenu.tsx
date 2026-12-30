import { Dialog } from '@base-ui/react/dialog';
import { XIcon } from '@phosphor-icons/react/dist/csr/X';
import { SHOP } from '../data/shop';
import { useFlavorStore } from '../stores/flavor';
import styles from './Header.module.css';
import { NAV_LINKS } from './navigation';
import { ShopStatus } from './ShopStatus';

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Loaded on the first tap. It renders in a portal, so it sets the page colour again itself. */
export default function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  const flavorId = useFlavorStore((state) => state.flavorId);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Popup className={styles.menu} data-flavor={flavorId}>
          <Dialog.Title className="visually-hidden">Menu</Dialog.Title>
          <Dialog.Close className={styles.menuClose} aria-label="Fermer le menu"><XIcon weight="bold" aria-hidden /></Dialog.Close>
          <nav aria-label="Menu">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={() => onOpenChange(false)}>{link.label}</a>
            ))}
          </nav>
          <div className={styles.menuFoot}>
            <ShopStatus />
            <a href={SHOP.phoneHref}>{SHOP.phone}</a>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
