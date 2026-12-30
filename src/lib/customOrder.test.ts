import { describe, expect, it } from 'vitest';
import { buildOrderMessage, EMPTY_ORDER, estimate, isValidPhone, validateCustomOrder, type CustomOrder } from './customOrder';

const now = new Date(2027, 0, 5);
const valid: CustomOrder = { ...EMPTY_ORDER, type: 'anniversaire', people: '10', date: '2027-01-09', name: 'Maëlle', phone: '06 12 34 56 78' };

describe('validateCustomOrder', () => {
  it('accepts a complete request', () => {
    expect(validateCustomOrder(valid, now)).toEqual({});
  });

  it('names every missing required field', () => {
    expect(Object.keys(validateCustomOrder(EMPTY_ORDER, now))).toEqual(['type', 'date', 'name', 'phone']);
  });

  it('refuses short notice and Mondays', () => {
    expect(validateCustomOrder({ ...valid, date: '2027-01-07' }, now).date).toMatch(/3 jours/);
    expect(validateCustomOrder({ ...valid, date: '2027-01-11' }, now).date).toMatch(/lundi/);
  });
});

it.each([
  ['06 12 34 56 78', true],
  ['+33 6 12 34 56 78', true],
  ['02.99.79.02.07', true],
  ['123456789', false],
  ['06 12 34', false],
])('phone %s', (phone, ok) => {
  expect(isValidPhone(phone)).toBe(ok);
});

it('estimates only when it can', () => {
  expect(estimate({ type: 'anniversaire', people: '10' })).toEqual([3800, 5200]);
  expect(estimate({ type: 'autre', people: '10' })).toBeNull();
  expect(estimate({ type: 'anniversaire', people: '' })).toBeNull();
});

it('writes the message the way a customer would', () => {
  expect(buildOrderMessage({ ...valid, diet: 'sans noix' })).toBe(
    'Bonjour, je souhaite commander un gâteau d’anniversaire pour 10 personnes, à récupérer le samedi 9 janvier.\nAllergies ou régime : sans noix\nMerci de me recontacter pour confirmer.\nMaëlle, 06 12 34 56 78',
  );
});
