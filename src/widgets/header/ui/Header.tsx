import { useEffect, useState } from 'react';

import { channel } from '@entities/channel';
import { MobileMenuButton } from '@features/mobile-menu';
import { cn } from '@shared/lib/cn';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label={`${channel.name} home`} onClick={() => setIsOpen(false)}>
        <img src="/assets/logo.svg" alt="" width="46" height="46" />
        <span>
          <strong>{channel.brandPrimary}</strong>
          <small>{channel.brandSecondary}</small>
        </span>
      </a>

      <MobileMenuButton isOpen={isOpen} onClick={() => setIsOpen((value) => !value)} />

      <nav className={cn('site-nav', isOpen && 'is-open')} id="site-nav" aria-label="Primary navigation">
        {channel.navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={cn(link.isCta && 'nav-cta')}
            target={link.isExternal ? '_blank' : undefined}
            rel={link.isExternal ? 'noopener noreferrer' : undefined}
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
