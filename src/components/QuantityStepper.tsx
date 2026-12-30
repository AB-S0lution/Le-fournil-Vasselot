import { MinusIcon } from '@phosphor-icons/react/dist/csr/Minus';
import { PlusIcon } from '@phosphor-icons/react/dist/csr/Plus';
import styles from './QuantityStepper.module.css';

interface QuantityStepperProps {
  label: string;
  value: number;
  max: number;
  onChange: (value: number) => void;
}

export function QuantityStepper({ label, value, max, onChange }: QuantityStepperProps) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <button type="button" aria-label={`Retirer : ${label}`} disabled={value === 0} onClick={() => onChange(value - 1)}>
        <MinusIcon weight="bold" aria-hidden />
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label={`Ajouter : ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <PlusIcon weight="bold" aria-hidden />
      </button>
    </div>
  );
}
