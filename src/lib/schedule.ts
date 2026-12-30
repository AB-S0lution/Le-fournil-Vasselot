import { BATCHES, SHOP, WEEK } from '../data/shop';
import type { Batch, Weekday } from '../data/types';
import { formatClock } from './format';

export interface ShopTime {
  day: Weekday;
  minutes: number;
}

const WEEKDAY_INDEX: Record<string, Weekday> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const parisClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

/** The time on the shop's wall, wherever the visitor is. */
export function toShopTime(date: Date): ShopTime {
  const parts = Object.fromEntries(parisClock.formatToParts(date).map((part) => [part.type, part.value]));
  return {
    day: WEEKDAY_INDEX[parts.weekday ?? ''] ?? 0,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

function nextDay(day: Weekday): Weekday {
  return ((day + 1) % 7) as Weekday;
}

function dayLabel(day: Weekday): string {
  return WEEK.find((entry) => entry.day === day)?.label.toLowerCase() ?? '';
}

export function isOpenDay(day: Weekday): boolean {
  return day !== SHOP.closedDay;
}

/** "aujourd’hui", "demain" or the weekday of the next opening. */
export function nextOpening({ day, minutes }: ShopTime): string {
  if (isOpenDay(day) && minutes < SHOP.opensAt) return 'aujourd’hui';
  const tomorrow = nextDay(day);
  return isOpenDay(tomorrow) ? 'demain' : dayLabel(nextDay(tomorrow));
}

export interface ShopStatus {
  open: boolean;
  label: string;
}

export function getStatus(time: ShopTime): ShopStatus {
  const open = isOpenDay(time.day) && time.minutes >= SHOP.opensAt && time.minutes < SHOP.closesAt;
  if (!open) return { open, label: `Fermé, ouvre ${nextOpening(time)} à ${formatClock(SHOP.opensAt)}` };
  const left = SHOP.closesAt - time.minutes;
  return {
    open,
    label: left <= 60 ? `Ouvert, ferme dans ${left} min` : `Ouvert jusqu’à ${formatClock(SHOP.closesAt)}`,
  };
}

export interface NextBatch {
  batch: Batch;
  /** Minutes to wait, or null when the batch is on another day. */
  inMinutes: number | null;
  when: string;
}

export function getNextBatch(time: ShopTime): NextBatch {
  const first = BATCHES[0];
  if (!first) throw new Error('The batch schedule is empty');
  const today = isOpenDay(time.day) ? BATCHES.find((batch) => batch.at > time.minutes) : undefined;
  if (today) return { batch: today, inMinutes: today.at - time.minutes, when: 'aujourd’hui' };
  return { batch: first, inMinutes: null, when: nextOpening({ day: time.day, minutes: SHOP.closesAt }) };
}
