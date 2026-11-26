'use client';

import { useEffect, useState } from 'react';
import WhatsAppButton from './WhatsAppButton';

/**
 * Compact "Book on WhatsApp" button for mobile.
 * Appears after the hero, and steps aside when the booking section or footer
 * is on screen (they have their own buttons) or when the lightbox is open (CSS).
 */
export default function MobileBookBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    const targets = ['book', 'footer'].map((id) => document.getElementById(id)).filter(Boolean);
    const state = { pastHero: false, nearEnd: new Set() };
    const update = () => setVisible(state.pastHero && state.nearEnd.size === 0);

    // Past the hero = scrolled most of its height (works with the pinned home hero too).
    const onScroll = () => {
      const past = !hero || window.scrollY > hero.offsetHeight * 0.85;
      if (past !== state.pastHero) { state.pastHero = past; update(); }
    };
    const endIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? state.nearEnd.add(e.target.id) : state.nearEnd.delete(e.target.id)));
      update();
    });

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    targets.forEach((t) => endIO.observe(t));
    return () => { window.removeEventListener('scroll', onScroll); endIO.disconnect(); };
  }, []);

  return (
    <div className={`book-bar ${visible ? 'is-visible' : ''}`} aria-hidden={!visible}>
      <WhatsAppButton
        variant="solid"
        message="availability"
        label="Check Availability"
        tabIndex={visible ? 0 : -1}
      />
    </div>
  );
}
