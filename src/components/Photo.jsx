'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { photo as getPhoto, resolvePhoto } from '@/data/images';
import { gsap, useGsap } from '@/lib/motion';
import MakeupLoader from './MakeupLoader';

/**
 * A photo with reserved aspect ratio (no layout shift), focal-point cropping,
 * and optional motion:
 *   parallax – number (0.1 = subtle … 0.25 = strong): the image drifts inside its frame on scroll
 *   reveal   – the frame wipes open when it scrolls into view
 *   loader   – show the makeup-illustration loader until the image has loaded
 *              (pass a number to choose which item the animation starts on)
 *
 * props: id (photo id from images.js) or slot (a photo object), priority, fill, className, sizes
 */
export default function Photo({
  id, slot, priority = false, fill = false, className = '', sizes,
  parallax = 0, reveal = false, revealDelay = 0, loader = false,
}) {
  const ref = useRef(null);
  const p = slot || getPhoto(id);
  const src = p && resolvePhoto(p.file);
  const withLoader = loader !== false && !!src;

  // loading → loaded (photo fades in, loader fades out) → done (loader removed)
  const [state, setState] = useState('loading');
  const markLoaded = () => setState((st) => (st === 'loading' ? 'loaded' : st));
  useEffect(() => {
    if (!withLoader) return undefined;
    // Already loaded before hydration (cached, or a fast connection)?
    const img = ref.current?.querySelector('img');
    if (img?.complete && img.naturalWidth > 0) markLoaded();
    return undefined;
  }, [withLoader, src]);
  useEffect(() => {
    if (state !== 'loaded') return undefined;
    const t = setTimeout(() => setState('done'), 900);
    return () => clearTimeout(t);
  }, [state]);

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
      // The wipe keeps the photo's rounded corners, and is removed once done.
      const r = getComputedStyle(ref.current).borderRadius || '0px';
      gsap.fromTo(ref.current,
        { clipPath: `inset(100% 0% 0% 0% round ${r})` },
        {
          clipPath: `inset(0% 0% 0% 0% round ${r})`, duration: 1.4, ease: 'expo.out', delay: revealDelay,
          clearProps: 'clipPath',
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
    <div
      ref={ref}
      className={`photo ${parallax ? 'photo--parallax' : ''} ${fill ? 'photo--fill' : ''} ${withLoader && state === 'loading' ? 'photo--loading' : ''} ${className}`}
      style={style}
      aria-busy={withLoader && state === 'loading' ? true : undefined}
    >
      <Image
        src={src}
        alt={p.alt}
        width={p.width}
        height={p.height}
        priority={priority}
        quality={85}
        sizes={sizes}
        style={{ objectPosition: p.focal || '50% 50%' }}
        onLoad={withLoader ? markLoaded : undefined}
        onError={withLoader ? markLoaded : undefined}
      />
      {withLoader && state !== 'done' && (
        <MakeupLoader start={typeof loader === 'number' ? loader : 0} hidden={state !== 'loading'} />
      )}
    </div>
  );
}
