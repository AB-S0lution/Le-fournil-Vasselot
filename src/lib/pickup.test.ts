import { describe, expect, it } from 'vitest';
import { getPickupDays } from './pickup';

describe('getPickupDays', () => {
  it('leaves an hour to prepare the order today', () => {
    const [today] = getPickupDays(new Date('2027-01-05T09:10:00Z')); // Tuesday, 10:10 in Paris
    expect(today?.label).toBe('Aujourd’hui');
    expect(today?.slots[0]).toBe(11 * 60 + 30);
  });

  it('skips Mondays and days with no slot left', () => {
    const days = getPickupDays(new Date('2027-01-10T18:30:00Z'), 3); // Sunday, 19:30
    expect(days.map((day) => day.id)).toEqual(['2027-01-12', '2027-01-13', '2027-01-14']);
    expect(days[0]?.label).toBe('mardi 12 janvier');
  });

  it('writes the first of the month as an ordinal', () => {
    const days = getPickupDays(new Date('2026-12-30T14:00:00Z')); // Wednesday
    expect(days.map((day) => day.label).slice(0, 3)).toEqual(['Aujourd’hui', 'Demain', 'vendredi 1er janvier']);
  });
});
