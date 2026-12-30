import type { ReactNode } from 'react';
import styles from './Field.module.css';

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string | undefined;
  wide?: boolean;
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby': string | undefined }) => ReactNode;
}

/** Label above, hint and error below, wired to the control for assistive tech. */
export function Field({ id, label, hint, error, wide = false, children }: FieldProps) {
  const messageId = `${id}-message`;
  const message = error ?? hint;
  return (
    <div className={styles.field} data-wide={wide}>
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': message ? messageId : undefined })}
      {message ? <p id={messageId} className={error ? styles.error : styles.hint}>{message}</p> : null}
    </div>
  );
}
