import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@shared/lib/cn';

type MobileMenuButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  isOpen: boolean;
};

export function MobileMenuButton({ isOpen, className, ...props }: MobileMenuButtonProps) {
  return (
    <button
      className={cn('nav-toggle', className)}
      type="button"
      aria-expanded={isOpen}
      aria-controls="site-nav"
      {...props}
    >
      <span className="sr-only">Toggle navigation</span>
      <span />
      <span />
      <span />
    </button>
  );
}
