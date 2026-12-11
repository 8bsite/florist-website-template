'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const MENU_LINKS = [
  { href: '#season', label: 'On the bench' },
  { href: '#work', label: 'Arrangements' },
  { href: '#dusk', label: 'Dusk delivery' },
  { href: '#events', label: 'Events' },
  { href: '#school', label: 'Night school' },
  { href: '#notes', label: 'Dear Marigold' },
  { href: '#contact', label: 'Order for tonight' }
];

/** navigation: top bar: brand mark and name, section links, Order for tonight button; phone menu overlay with address, hours and phone */
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState<boolean | null>(null);
  const nav= useRef<HTMLElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  openRef.current = open;

  // Publish the bar height as --nav-h and keep it current.
  useEffect(() => {
    const el = nav.current;
    if (!el) return;
    const setHeight = () => document.documentElement.style.setProperty('--nav-h', el.offsetHeight + 'px');
    setHeight();
    if (!('ResizeObserver' in window)) return;
    const observer = new ResizeObserver(setHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Hide the bar when scrolling down past 140px while the menu is closed.
  useEffect(() => {
    let lastY = window.scrollY, isHidden = false;
    const onScroll = () => {
      const y = window.scrollY, dy = y - lastY;
      if (Math.abs(dy) < 3) return;
      const hide = dy > 0 && y > 140 && !openRef.current;
      if (hide !== isHidden) { isHidden = hide; setHidden(hide); }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const closeMenu = () => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    openButton.current?.focus();
  };
  const closeOnLink = () => {
    setOpen(false);
    window.motionKit?.wheel?.start();
  };

  // Once the menu is shown, move focus to its close button.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  return (
    <header id="navigation" data-8b-section="navigation" className={hidden === null ? undefined : hidden ? 'is-hidden' : ''} ref={nav}>
      <a className="nav__brand" href="#opening" aria-label="Moth and Marigold, to the top">
        {" "}
        <svg viewBox="0 0 46 22" aria-hidden="true">
          <rect x="0" y="0" width="15" height="22" fill="currentColor" />
          <rect x="15" y="10" width="7" height="2" fill="currentColor" />
          <path d="M22 22 A12 22 0 0 1 46 22 Z" fill="currentColor" />
        </svg>
        {" "}
        <span>Moth &amp; Marigold</span>
        {" "}
      </a>
      {" "}
      <nav className="nav__links" aria-label="Main">
        <a className="m-link-2" href="#season">On the bench</a>
        {" "}
        <a className="m-link-2" href="#work">Arrangements</a>
        {" "}
        <a className="m-link-2" href="#dusk">Dusk delivery</a>
        {" "}
        <a className="m-link-2" href="#events">Events</a>
        {" "}
        <a className="m-link-2" href="#school">Night school</a>
        {" "}
        <a className="m-link-2" href="#notes">Dear Marigold</a>
      </nav>
      {" "}
      <a className="nav__cta" href="#contact">Order for tonight <span className="m-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></span></a>
      {" "}
      <button className="nav__menu m-icon" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open the menu" ref={openButton} onClick={openMenu}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M1 4.5h14M1 11.5h14" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      {" "}
      <div className="menu" id="menu" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') closeMenu(); }} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="menu__top">
          <span className="m-text-3">Moth &amp; Marigold</span>
          {" "}
          <button className="menu__close m-icon" type="button" aria-label="Close the menu" ref={closeButton} onClick={closeMenu}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          {MENU_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 && " "}
              <a href={link.href} onClick={closeOnLink}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        <div className="menu__foot">
          <p className="m-text-8">418 Whitaker Street, Savannah · Tue–Sat, 11 am to 9 pm</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+19120000000">(912) 000-0000</a>
        </div>
      </div>
    </header>
  );
}
