'use client';

import { useRef } from 'react';
import { gsap, useGsap } from '@/lib/motion';

/**
 * Headline whose words rise out of a mask, one after another.
 *   text    – the full line
 *   italic  – optional ending words to set in italics on their own line ("like you.")
 *   instant – animate on load (hero) instead of on scroll
 */
export default function SplitText({ as: Tag = 'h2', text, italic, className = '', instant = false, delay = 0, ...rest }) {
  const ref = useRef(null);

  useGsap(ref, () => {
    const words = ref.current.querySelectorAll('.sw__i');
    // y: 0 clears the CSS pre-hide offset, which GSAP would otherwise keep as a base value.
    gsap.fromTo(words, { y: 0, yPercent: 115, rotate: 4 }, {
      y: 0,
      yPercent: 0,
      rotate: 0,
      duration: 1.2,
      ease: 'expo.out',
      stagger: Math.min(0.07, 1.1 / words.length),
      delay,
      ...(instant ? {} : { scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true } }),
    });
  }, [text]);

  let main = text;
  let tail = null;
  if (italic && text.endsWith(italic)) {
    main = text.slice(0, -italic.length).trim();
    tail = italic;
  }
  const words = (s, cls = '') =>
    s.split(' ').flatMap((w, i) => [
      i > 0 ? ' ' : null,
      <span key={`${cls}${i}`} className={`sw ${cls}`}><span className="sw__i">{w}</span></span>,
    ]);

  return (
    <Tag ref={ref} className={`split ${className}`} {...rest}>
      {words(main)}
      {tail && <>{' '}<em className="split__tail">{words(tail, 'i')}</em></>}
    </Tag>
  );
}
