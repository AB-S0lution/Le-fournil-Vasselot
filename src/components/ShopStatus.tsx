import { useShopTime } from '../hooks/useShopTime';
import { getStatus } from '../lib/schedule';

/** "Ouvert jusqu'à 20 h". Empty in the pre-rendered page, because it depends on the visitor's clock. */
export function ShopStatus({ className }: { className?: string | undefined }) {
  const time = useShopTime();
  if (!time) return null;
  const status = getStatus(time);
  return <p className={className} data-open={status.open}>{status.label}</p>;
}
