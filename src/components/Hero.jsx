'use client';

import { useRef } from 'react';
import { hero, business } from '@/data/content';
import { slots } from '@/data/images';
import { gsap, useGsap } from '@/lib/motion';
import Photo from './Photo';
import SplitText from './SplitText';
import WhatsAppButton from './WhatsAppButton';

export default function Hero() {
  const ref = useRef(null);

  useGsap(ref, () => {
    // Portrait opens like a curtain, then settles from a slow zoom.
    gsap.fromTo('.hero__reveal', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' });
    gsap.from('.hero__reveal img', { scale: 1.3, duration: 2.6, ease: 'expo.out' });
    gsap.fromTo('.hero__overlay', { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power2.out', delay: 0.4 });
    gsap.fromTo('.hero__fade', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.12, delay: 1.05 });
    gsap.fromTo('.hero__rule', { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 1.4, ease: 'expo.inOut', delay: 0.6 });

    // Scroll (hero is pinned; About slides over it): portrait drifts, copy lifts away, scene dims.
    gsap.to('.hero__reveal img', {
      yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('.hero__content', {
      yPercent: -18, opacity: 0.2, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.fromTo('.hero__dim', { opacity: 0 }, {
      opacity: 0.6, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={ref}>
      <div className="hero__media">
        <div className="hero__reveal">
          <Photo id={slots.hero} priority fill sizes="100vw" />
        </div>
        <div className="hero__overlay" aria-hidden="true" />
        <div className="hero__dim" aria-hidden="true" />
      </div>

      <div className="hero__content">
        <p className="eyebrow eyebrow--light hero__eyebrow hero__fade">Makeup artistry · {business.location}</p>
        <SplitText as="h1" id="hero-title" className="hero__title" text={hero.headline} italic="like you." instant delay={0.55} tabIndex={-1} />
        <span className="hero__rule" aria-hidden="true" />
        <p className="hero__copy hero__fade">{hero.copy}</p>
        <div className="hero__actions hero__fade">
          <WhatsAppButton variant="light" message={hero.primary.message} label={hero.primary.label} />
          <a className="link-arrow link-arrow--light" href={hero.secondary.href}>{hero.secondary.label}</a>
        </div>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to About">
        <span aria-hidden="true" />
      </a>
    </section>
  );
}
