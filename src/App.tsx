import { MotionConfig } from 'motion/react';
import { lazy, Suspense, type ReactNode } from 'react';
import { Toaster } from 'sonner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Anatomy } from './features/anatomy/Anatomy';
import { Batches } from './features/batches/Batches';
import { BoxBuilder } from './features/box/BoxBuilder';
import { Catalog } from './features/catalog/Catalog';
import { CustomOrderForm } from './features/custom-order/CustomOrderForm';
import { Hero } from './features/hero/Hero';
import { Reviews } from './features/reviews/Reviews';
import { Visit } from './features/visit/Visit';
import { useHydrated } from './hooks/useHydrated';
import { useFlavorStore } from './stores/flavor';

const CartDrawer = lazy(() => import('./features/cart/CartDrawer'));

/** Sets the page colour. Sections arrive as children so they do not re-render with it. */
function FlavorTheme({ children }: { children: ReactNode }) {
  const flavorId = useFlavorStore((state) => state.flavorId);
  return <div data-flavor={flavorId}>{children}</div>;
}

function ClientOnly({ children }: { children: ReactNode }) {
  return useHydrated() ? children : null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <FlavorTheme>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <Header />
        <main id="contenu">
          <Hero />
          <Anatomy />
          <BoxBuilder />
          <Batches />
          <Catalog />
          <Reviews />
          <CustomOrderForm />
          <Visit />
        </main>
        <Footer />
      </FlavorTheme>
      <ClientOnly>
        <Suspense fallback={null}>
          <CartDrawer />
        </Suspense>
        <Toaster position="bottom-center" toastOptions={{ className: 'toast', duration: 2600 }} />
      </ClientOnly>
    </MotionConfig>
  );
}
