'use client';

import { useRef } from 'react';
import { marquee } from '@/data/content';
import { gsap, ScrollTrigger, useGsap } from '@/lib/motion';

/** An endless ribbon of words that speeds up and reverses with scroll direction. */
export default function Marquee({ items = marquee, tone = 'light' }) {
  const ref = useRef(null);

  useGsap(ref, () => {
    const track = ref.current.querySelector('.marquee__track');
    const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: ref.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity() / 300;
        const dir = self.direction || 1;
        gsap.to(loop, {
          timeScale: dir * Math.min(4, 1 + Math.abs(v)), duration: 0.25, overwrite: true,
          onComplete: () => gsap.to(loop, { timeScale: dir, duration: 1.2, overwrite: true }),
        });
      },
    });
  });

  const row = items.map((w, i) => (
    <span key={i} className="marquee__item">{w}<span className="marquee__dot" aria-hidden="true">✦</span></span>
  ));

  return (
    <div className={`marquee marquee--${tone}`} ref={ref} aria-hidden="true">
      <div className="marquee__track">{row}{row}</div>
    </div>
  );
}
