'use client';

import Logo from './Logo';
import { useEffect, useRef, useState } from 'react';
import { business, nav, hero, services, waLink } from '@/data/content';
import { useRoute } from '@/lib/route';
import { startScroll, stopScroll } from '@/lib/motion';
import WhatsAppButton from './WhatsAppButton';

function ServicesMenu({ route }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const hovered = useRef(false); // opened by mouse hover: a click shouldn't close it again

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (!wrap.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); wrap.current?.querySelector('button')?.focus(); } };
    document.addEventListener('pointerdown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  useEffect(() => setOpen(false), [route]);

  return (
    <li
      className={`dd ${open ? 'is-open' : ''}`}
      ref={wrap}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') { hovered.current = true; setOpen(true); } }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') { hovered.current = false; setOpen(false); } }}
      onBlur={(e) => { if (!wrap.current.contains(e.relatedTarget)) setOpen(false); }}
    >
      <button type="button" className="dd__btn" aria-expanded={open} aria-controls="services-menu" onClick={() => setOpen((v) => (hovered.current ? true : !v))}>
        Services <span className="dd__caret" aria-hidden="true" />
      </button>
      <div className="dd__panel" id="services-menu" hidden={!open}>
        <ul>
          {services.map((s) => (
            <li key={s.slug}>
              <a href={`/${s.slug}`} aria-current={route === s.slug ? 'page' : undefined} onClick={() => setOpen(false)}>
                <span className="dd__num">{s.number}</span>{s.title}
              </a>
            </li>
          ))}
          <li><a className="dd__all" href="/#services" onClick={() => setOpen(false)}>All services</a></li>
        </ul>
      </div>
    </li>
  );
}

export default function Header() {
  const { route } = useRoute();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  // Transparent over the hero; solid white after. Hides on scroll down, returns on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > window.innerHeight * 0.55);
      setHidden(y > window.innerHeight && y > last + 4);
      if (y < last - 4 || y < window.innerHeight) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  useEffect(() => setOpen(false), [route]);

  // Mobile menu: Escape closes, focus moves into the panel, simple focus trap.
  useEffect(() => {
    if (!open) return undefined;
    stopScroll();
    const panel = panelRef.current;
    const focusables = panel.querySelectorAll('a, button');
    focusables[0]?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
      if (e.key === 'Tab' && focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); toggleRef.current.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); toggleRef.current.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { startScroll(); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''} ${open ? 'header--open' : ''} ${hidden && !open ? 'header--hidden' : ''}`}>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.querySelector('main h1')?.focus(); }}>
        Skip to content
      </a>
      <div className="header__inner">
        <a className="wordmark" href="/" aria-label={`${business.name} — home`}>
          <Logo title="" />
        </a>
        <span className="header__divider" aria-hidden="true" />

        <nav className="header__nav" aria-label="Main">
          <ul>
            {nav.map((item) =>
              item.children
                ? <ServicesMenu key={item.href} route={route} />
                : <li key={item.href}><a href={item.href}>{item.label}</a></li>
            )}
          </ul>
        </nav>

        <div className="header__actions">
          <WhatsAppButton className="header__cta" variant="solid" message={hero.primary.message} label={hero.primary.label} />
        </div>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle__bars" aria-hidden="true"><span /><span /></span>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <svg className="nav-glass-defs" aria-hidden="true" focusable="false">
        <filter id="nav-glass" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.022" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2.5" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="34" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div id="mobile-menu" ref={panelRef} className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} style={{ '--i': i }}>
                <a href={item.href} onClick={close}>{item.label}</a>
                {item.children && (
                  <ul className="mobile-menu__sub">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <a href={`/${s.slug}`} onClick={close} aria-current={route === s.slug ? 'page' : undefined}>
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--light mobile-menu__cta" href={waLink('availability')} target="_blank" rel="noopener noreferrer" onClick={close}>
          <span>{hero.primary.label}</span><span className="sr-only"> on WhatsApp (opens WhatsApp)</span>
        </a>
        <p className="mobile-menu__meta">{business.location}</p>
      </div>
    </header>
  );
}
