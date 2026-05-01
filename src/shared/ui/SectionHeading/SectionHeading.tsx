import type { ReactNode } from 'react';

import { cn } from '@shared/lib/cn';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  children?: ReactNode;
};

export function SectionHeading({ eyebrow, title, description, centered, children }: SectionHeadingProps) {
  return (
    <div className={cn('section-heading reveal', centered && 'center')}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
      {children}
    </div>
  );
}
