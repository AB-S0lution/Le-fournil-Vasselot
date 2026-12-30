import { useId, useState, type SubmitEvent } from 'react';
import { Button } from '../../components/Button';
import { Field } from '../../components/Field';
import { isValidPhone } from '../../lib/customOrder';
import { formatClock } from '../../lib/format';
import { getPickupDays } from '../../lib/pickup';
import styles from './CartDrawer.module.css';

export interface Pickup {
  reference: string;
  dayLabel: string;
  slotLabel: string;
  name: string;
}

function createReference(): string {
  const [value = 0] = crypto.getRandomValues(new Uint16Array(1));
  return `FV ${String(value % 1000).padStart(3, '0')}`;
}

export function PickupForm({ onConfirm }: { onConfirm: (pickup: Pickup) => void }) {
  const [days] = useState(() => getPickupDays(new Date()));
  const [dayId, setDayId] = useState(days[0]?.id ?? '');
  const day = days.find((option) => option.id === dayId) ?? days[0];
  const [slot, setSlot] = useState(day?.slots[0] ?? 0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const prefix = useId();

  // Changing the day can remove the chosen slot: fall back to the first one available.
  const chosenSlot = day?.slots.includes(slot) ? slot : (day?.slots[0] ?? 0);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = {
      ...(name.trim() ? {} : { name: 'Indiquez votre nom.' }),
      ...(isValidPhone(phone) ? {} : { phone: 'Indiquez un numéro à dix chiffres.' }),
    };
    setErrors(found);
    if ('name' in found || 'phone' in found) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${'name' in found ? 'name' : 'phone'}"]`)?.focus();
      return;
    }
    if (day) onConfirm({ reference: createReference(), dayLabel: day.label, slotLabel: formatClock(chosenSlot), name: name.trim() });
  }

  return (
    <form className={styles.pickup} onSubmit={submit} noValidate>
      <h3>Retrait en boutique</h3>
      <div className={styles.pickupGrid}>
        <Field id={`${prefix}-day`} label="Jour">
          {(control) => (
            <select {...control} value={day?.id} onChange={(event) => setDayId(event.target.value)}>
              {days.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
            </select>
          )}
        </Field>
        <Field id={`${prefix}-slot`} label="Heure">
          {(control) => (
            <select {...control} value={chosenSlot} onChange={(event) => setSlot(Number(event.target.value))}>
              {day?.slots.map((option) => <option key={option} value={option}>{formatClock(option)}</option>)}
            </select>
          )}
        </Field>
        <Field id={`${prefix}-name`} label="Votre nom" error={errors.name}>
          {(control) => <input {...control} name="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />}
        </Field>
        <Field id={`${prefix}-phone`} label="Téléphone" error={errors.phone}>
          {(control) => <input {...control} name="phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />}
        </Field>
      </div>
      <Button type="submit">Réserver, je paie sur place</Button>
    </form>
  );
}
