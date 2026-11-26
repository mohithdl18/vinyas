'use client';

import { useRef } from 'react';
import { reviewsIntro, testimonials } from '@/data/content';
import { gsap, useGsap } from '@/lib/motion';
import Reveal from './Reveal';
import SplitText from './SplitText';

export default function Reviews() {
  const ref = useRef(null);

  useGsap(ref, () => {
    // Quotes surface line by line as they enter, then drift at slightly different speeds.
    ref.current.querySelectorAll('.quote').forEach((q, i) => {
      gsap.from(q.querySelector('.quote__lead'), {
        y: 50, opacity: 0, filter: 'blur(6px)', duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: q, start: 'top 88%', once: true },
      });
      gsap.from(q.querySelector('blockquote'), {
        y: 24, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.2,
        scrollTrigger: { trigger: q, start: 'top 88%', once: true },
      });
      gsap.from(q.querySelector('figcaption'), {
        x: -20, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.3,
        scrollTrigger: { trigger: q, start: 'top 88%', once: true },
      });
      gsap.from(q.querySelector('figure'), {
        '--rule': 0, duration: 1.4, ease: 'expo.inOut',
        scrollTrigger: { trigger: q, start: 'top 90%', once: true },
      });
      if (window.innerWidth >= 900) {
        gsap.to(q, {
          y: [-20, 30, -40][i] || 0, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
    });
    gsap.to('.reviews__mark', {
      yPercent: 40, rotate: 8, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  return (
    <section id="reviews" className="section reviews" aria-labelledby="reviews-title" ref={ref}>
      <span className="reviews__mark" aria-hidden="true">“</span>
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal><p className="eyebrow">{reviewsIntro.eyebrow}</p></Reveal>
          <SplitText id="reviews-title" className="section-title" text={reviewsIntro.title} italic="Words" />
        </div>

        <ul className="quotes">
          {testimonials.map((t, i) => (
            <li key={t.name} className={`quote quote--${i + 1}`}>
              <figure>
                {/* Highlight is visual only; the full review below is what's read out. */}
                <p className="quote__lead" aria-hidden="true">“{t.lead || t.quote}”</p>
                <blockquote><p>{t.text}</p></blockquote>
                <figcaption>— {t.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
