'use client';
// Motion helpers: GSAP + ScrollTrigger for scroll animation, Lenis for smooth scrolling.
// Everything is skipped when the visitor has "reduce motion" switched on.
import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;

export function initSmoothScroll() {
  if (lenis || reducedMotion()) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const stopScroll = () => { lenis?.stop(); document.body.classList.add('no-scroll'); };
export const startScroll = () => { lenis?.start(); document.body.classList.remove('no-scroll'); };
export const resizeScroll = () => lenis?.resize();

const headerOffset = () => (document.querySelector('.header')?.offsetHeight || 0) + 8;

/** Scroll to a section id, an element, or 0 (top). */
export function scrollToTarget(target, { immediate = false } = {}) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (target !== 0 && !el) return;
  if (lenis) {
    lenis.resize(); // the page may have just changed height (route change)
    lenis.scrollTo(target === 0 ? 0 : el, { offset: target === 0 ? 0 : -headerOffset(), immediate, force: true });
  } else {
    const y = target === 0 ? 0 : el.getBoundingClientRect().top + window.scrollY - headerOffset();
    window.scrollTo({ top: y, behavior: immediate || reducedMotion() ? 'auto' : 'smooth' });
  }
}

/** Runs a GSAP setup scoped to `ref`, cleaned up on unmount. No-op under reduced motion. */
export function useGsap(ref, setup, deps = []) {
  useLayoutEffect(() => {
    if (reducedMotion() || !ref.current) return undefined;
    const ctx = gsap.context(setup, ref);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
