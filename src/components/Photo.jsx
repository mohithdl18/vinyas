'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { photo as getPhoto, resolvePhoto } from '@/data/images';
import { gsap, useGsap } from '@/lib/motion';

/**
 * A photo with reserved aspect ratio (no layout shift), focal-point cropping,
 * and optional motion:
 *   parallax – number (0.1 = subtle … 0.25 = strong): the image drifts inside its frame on scroll
 *   reveal   – the frame wipes open when it scrolls into view
 *
 * props: id (photo id from images.js) or slot (a photo object), priority, fill, className, sizes
 */
export default function Photo({
  id, slot, priority = false, fill = false, className = '', sizes,
  parallax = 0, reveal = false, revealDelay = 0,
}) {
  const ref = useRef(null);
  const p = slot || getPhoto(id);
  const src = p && resolvePhoto(p.file);

  useGsap(ref, () => {
    const img = ref.current.querySelector('img');
    if (parallax && img) {
      gsap.fromTo(img,
        { yPercent: -parallax * 50 },
        {
          yPercent: parallax * 50, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
    }
    if (reveal) {
      gsap.fromTo(ref.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out', delay: revealDelay,
          scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
        });
      if (img) gsap.from(img, {
        scale: 1.25, duration: 1.8, ease: 'expo.out', delay: revealDelay,
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      });
    }
  }, [parallax, reveal, src]);

  if (!p) return null;
  const style = fill ? undefined : { aspectRatio: `${p.width} / ${p.height}`, '--r': p.width / p.height };

  if (!src) {
    return (
      <div ref={ref} className={`photo photo--placeholder ${fill ? 'photo--fill' : ''} ${className}`} style={style}
        role="img" aria-label={`Photo placeholder: ${p.placeholder || p.alt}`}>
        <span className="photo__mono" aria-hidden="true">VE</span>
        <span className="photo__label" aria-hidden="true">{p.placeholder || 'Photograph'}</span>
      </div>
    );
  }

  return (
    <div ref={ref} className={`photo ${parallax ? 'photo--parallax' : ''} ${fill ? 'photo--fill' : ''} ${className}`} style={style}>
      <Image
        src={src}
        alt={p.alt}
        width={p.width}
        height={p.height}
        priority={priority}
        quality={85}
        sizes={sizes}
        style={{ objectPosition: p.focal || '50% 50%' }}
      />
    </div>
  );
}
