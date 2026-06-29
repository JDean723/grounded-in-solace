'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';

const LINKS = [
  { href: '/#services', label: 'Services' },
  { href: '/#team', label: 'Our Care Team' },
  { href: '/#beyond', label: 'For Organizations' },
  { href: '/#journal', label: 'Journal' },
  { href: '/#contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled((window.scrollY || 0) > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('locked', open);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={'site' + (scrolled ? ' scrolled' : '')} id="site-header">
        <div className="navbar">
          <a className="brand" href="/" aria-label="Grounded in Solace, home">
            <Logo imgClass="brand-logo" fbClass="brand-fallback" />
          </a>
          <nav className="navlinks" aria-label="Primary">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <button className="nav-cta" data-book aria-haspopup="dialog">
            Begin a consultation <span className="arr">&rarr;</span>
          </button>
          <button
            className="menu-btn"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div className={'m-scrim' + (open ? ' open' : '')} onClick={() => setOpen(false)}></div>
      <aside className={'m-panel' + (open ? ' open' : '')} aria-label="Mobile menu" aria-hidden={!open}>
        <button className="close" onClick={() => setOpen(false)}>
          Close
        </button>
        <nav aria-label="Mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <button className="nav-cta" data-book onClick={() => setOpen(false)}>
          Begin a consultation <span className="arr">&rarr;</span>
        </button>
      </aside>
    </>
  );
}
