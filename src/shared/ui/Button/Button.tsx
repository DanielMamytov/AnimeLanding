import type { AnchorHTMLAttributes, ReactNode } from 'react';

import { cn } from '@shared/lib/cn';

type ButtonVariant = 'primary' | 'ghost';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

export function Button({ children, className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <a className={cn('button', variant, className)} {...props}>
      {children}
    </a>
  );
}
