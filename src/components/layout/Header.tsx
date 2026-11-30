import { useState } from 'react';
import { navLinks } from '../../data/site';
import { ArrowUpRightIcon } from '../ui/Icons';

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-pill">
        <a className="brand" href="#top" aria-label="PISA home">
          PISA
        </a>

        <nav
          className={`site-nav ${open ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-cta" href="#download">
            Get App Now
            <ArrowUpRightIcon className="header-cta__icon" />
          </a>

          <button
            className={`menu-toggle ${open ? 'is-open' : ''}`}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
