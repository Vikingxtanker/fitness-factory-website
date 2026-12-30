'use client';

import { useEffect, useRef, useState } from 'react';
import type { GymConfig } from '@/config/gym';

const LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#training', label: 'Training' },
  { href: '#membership', label: 'Membership' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: Fitness Factory wordmark, section links, Join the Gym CTA; phone menu overlay */
export default function Nav({ config }: { config: GymConfig }) {
  const [open, setOpen] = useState(false);
  const [barHidden, setBarHidden] = useState(false);
  const hiddenRef = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const showBar = () => { hiddenRef.current = false; setBarHidden(false); };

  useEffect(() => {
    let lastY = window.scrollY, turnY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY) {
        if (hiddenRef.current) turnY = y;
        else if (y > 160 && y - turnY > 24) { hiddenRef.current = true; setBarHidden(true); turnY = y; }
      } else if (y < lastY) {
        if (!hiddenRef.current) turnY = y;
        else if (turnY - y > 24 || y < 80) { hiddenRef.current = false; setBarHidden(false); turnY = y; }
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.motionKit?.wheel?.stop();
    closeButton.current?.focus();
  }, [open]);

  const close = (focusToggle: boolean) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focusToggle) toggle.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); window.motionKit?.wheel?.start(); toggle.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="navigation" data-8b-section="navigation">
      <div className="nav__bar" data-hidden={barHidden ? '' : undefined} onFocus={showBar}>
        <a className="nav__logo" href="#hero" aria-label={`${config.business.name}, back to the top`}>{config.business.name}</a>
        <nav aria-label="Main">
          <ul className="nav__links" data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#contact">
          <span className="m-btn__label">Join the Gym</span>
        </a>
        {" "}
        <button className="m-iconbtn nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => setOpen(true)}>
          <span className="sr-only">Open the menu</span>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M4 9h16M4 15h16" />
          </svg>
        </button>
      </div>
      <div className="menu" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) close(false); }}>
        <button className="m-iconbtn menu__close" type="button" ref={closeButton} onClick={() => close(true)}>
          <span className="sr-only">Close the menu</span>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {" "}
        <nav aria-label="Menu">
          <ul className="menu__links" data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-text-3" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <a className="m-btn-2 menu__cta" href="#contact">
          <span className="m-btn__label">Join the Gym</span>
        </a>
      </div>
    </header>
  );
}
