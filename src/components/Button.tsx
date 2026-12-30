import clsx from 'clsx';
import type { ComponentProps } from 'react';
import styles from './Button.module.css';

type Variant = 'solid' | 'outline' | 'plain';

interface StyleProps {
  variant?: Variant;
}

export function Button({ variant = 'solid', className, type = 'button', ...props }: ComponentProps<'button'> & StyleProps) {
  return <button type={type} className={clsx(styles.button, styles[variant], className)} {...props} />;
}

export function ButtonLink({ variant = 'solid', className, children, ...props }: ComponentProps<'a'> & StyleProps) {
  return (
    <a className={clsx(styles.button, styles[variant], className)} {...props}>
      {children}
    </a>
  );
}
