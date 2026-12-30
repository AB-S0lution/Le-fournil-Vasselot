import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { useCartStore } from './stores/cart';
import './styles';

const container = document.getElementById('root');
if (!container) throw new Error('Missing #root element');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Production HTML is pre-rendered; the dev server starts from an empty root.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);

void useCartStore.persist.rehydrate();
