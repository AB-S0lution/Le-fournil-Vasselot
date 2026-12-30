import { describe, expect, it } from 'vitest';
import { getNextBatch, getStatus, toShopTime } from './schedule';

describe('toShopTime', () => {
  it('reads the clock in Paris, winter and summer', () => {
    expect(toShopTime(new Date('2027-01-05T06:30:00Z'))).toEqual({ day: 2, minutes: 7 * 60 + 30 });
    expect(toShopTime(new Date('2027-07-06T06:30:00Z'))).toEqual({ day: 2, minutes: 8 * 60 + 30 });
  });

  it('handles midnight as minute zero', () => {
    expect(toShopTime(new Date('2027-01-05T23:00:00Z'))).toEqual({ day: 3, minutes: 0 });
  });
});

describe('getStatus', () => {
  it.each([
    [{ day: 2, minutes: 7 * 60 }, true, 'Ouvert jusqu’à 20 h'],
    [{ day: 2, minutes: 19 * 60 + 20 }, true, 'Ouvert, ferme dans 40 min'],
    [{ day: 2, minutes: 20 * 60 }, false, 'Fermé, ouvre demain à 7 h'],
    [{ day: 3, minutes: 5 * 60 }, false, 'Fermé, ouvre aujourd’hui à 7 h'],
    [{ day: 0, minutes: 21 * 60 }, false, 'Fermé, ouvre mardi à 7 h'],
    [{ day: 1, minutes: 12 * 60 }, false, 'Fermé, ouvre demain à 7 h'],
  ] as const)('%o', (time, open, label) => {
    expect(getStatus(time)).toEqual({ open, label });
  });
});

describe('getNextBatch', () => {
  it('counts down to the next batch of the day', () => {
    expect(getNextBatch({ day: 4, minutes: 9 * 60 + 18 })).toMatchObject({ inMinutes: 42, batch: { label: 'Cookies du matin' } });
  });

  it('moves to the next open day after the last batch, and on Mondays', () => {
    expect(getNextBatch({ day: 0, minutes: 18 * 60 })).toMatchObject({ inMinutes: null, when: 'mardi' });
    expect(getNextBatch({ day: 1, minutes: 9 * 60 })).toMatchObject({ inMinutes: null, when: 'demain' });
  });
});
