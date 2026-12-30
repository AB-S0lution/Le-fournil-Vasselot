import { ListIcon } from '@phosphor-icons/react/dist/csr/List';
import { ToteIcon } from '@phosphor-icons/react/dist/csr/Tote';
import { lazy, Suspense, useState } from 'react';
import { SHOP } from '../data/shop';
import { useActiveSection } from '../hooks/useActiveSection';
import { cartCount, useCartStore } from '../stores/cart';
import styles from './Header.module.css';
import { NAV_LINKS } from './navigation';
import { ShopStatus } from './ShopStatus';

const loadMenu = () => import('./MobileMenu');
const MobileMenu = lazy(loadMenu);

const WATCHED = ['accueil', 'fournees', 'avis', ...NAV_LINKS.map((link) => link.id)] as const;

export function Header() {
  const active = useActiveSection(WATCHED);
  const count = useCartStore((state) => cartCount(state.lines));
  const openCart = useCartStore((state) => state.setOpen);
  /** null until the first tap, so the menu code is only fetched when it is needed. */
  const [menuOpen, setMenuOpen] = useState<boolean | null>(null);

  return (
    <header className={styles.header} data-overlay={active === null || active === 'accueil'}>
      <a className={styles.brand} href="#accueil">{SHOP.name}</a>
      <ShopStatus className={styles.status} />
      <nav className={styles.nav} aria-label="Navigation principale">
        {NAV_LINKS.map((link) => (
          <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined}>{link.label}</a>
        ))}
      </nav>
      <button type="button" className={styles.cart} onClick={() => openCart(true)} aria-label={`Ouvrir le panier, ${count} ${count > 1 ? 'articles' : 'article'}`}>
        <ToteIcon weight="bold" aria-hidden />
        {/* The key restarts the bump each time the count changes. */}
        {count > 0 ? <span key={count} className={styles.count}>{count}</span> : null}
      </button>
      <button
        type="button"
        className={styles.menuButton}
        aria-label="Ouvrir le menu"
        aria-haspopup="dialog"
        aria-expanded={menuOpen === true}
        onPointerEnter={() => void loadMenu()}
        onClick={() => setMenuOpen(true)}
      >
        <ListIcon weight="bold" aria-hidden />
      </button>
      {menuOpen === null ? null : (
        <Suspense fallback={null}>
          <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
        </Suspense>
      )}
    </header>
  );
}
