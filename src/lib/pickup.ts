import { SHOP } from '../data/shop';
import { isOpenDay, toShopTime } from './schedule';

const LEAD_MINUTES = 60;
const SLOT_MINUTES = 30;
const DAY_MS = 86_400_000;

export interface PickupDay {
  /** Stable key, YYYY-MM-DD in Paris. */
  id: string;
  label: string;
  slots: readonly number[];
}

const idFormat = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', dateStyle: 'short' });
const labelFormat = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

function slotsFrom(earliest: number): number[] {
  const slots: number[] = [];
  for (let at = SHOP.opensAt + SLOT_MINUTES; at <= SHOP.closesAt - SLOT_MINUTES; at += SLOT_MINUTES) {
    if (at >= earliest) slots.push(at);
  }
  return slots;
}

/** The next open days that still have a pickup slot, today included when there is time left. */
export function getPickupDays(now: Date, count = 5): PickupDay[] {
  const days: PickupDay[] = [];
  for (let offset = 0; days.length < count && offset < 21; offset += 1) {
    const date = new Date(now.getTime() + offset * DAY_MS);
    const time = toShopTime(date);
    if (!isOpenDay(time.day)) continue;
    const slots = slotsFrom(offset === 0 ? time.minutes + LEAD_MINUTES : 0);
    if (slots.length === 0) continue;
    const label = offset === 0 ? 'Aujourd’hui' : offset === 1 ? 'Demain' : labelFormat.format(date).replace(/ 1 /, ' 1er ');
    days.push({ id: idFormat.format(date), label, slots });
  }
  return days;
}
