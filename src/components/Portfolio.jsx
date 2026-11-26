'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { portfolioFilters, portfolioIntro } from '@/data/content';
import { gallery as defaultGallery, photo } from '@/data/images';
import { gsap, ScrollTrigger, reducedMotion, useGsap } from '@/lib/motion';
import Photo from './Photo';
import Reveal from './Reveal';
import SplitText from './SplitText';
import Lightbox from './Lightbox';

// "View" cursor: a maroon circle that follows the mouse while it's over a portfolio
// image, in place of the normal pointer. Mouse/trackpad only (touch keeps tap-to-open).
function useViewCursor(areaRef, cursorRef) {
  useEffect(() => {
    const area = areaRef.current;
    const cur = cursorRef.current;
    if (!area || !cur || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const still = reducedMotion();
    const xTo = gsap.quickTo(cur, 'x', { duration: still ? 0 : 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(cur, 'y', { duration: still ? 0 : 0.45, ease: 'power3.out' });
    let shown = false;
    let last = null; // last pointer position, to re-check what's under it while scrolling
    const show = (on, e) => {
      if (on === shown) return;
      shown = on;
      if (on && e) gsap.set(cur, { x: e.clientX, y: e.clientY }); // appear where the mouse is
      gsap.to(cur, { scale: on ? 1 : 0, duration: still ? 0 : 0.45, ease: on ? 'back.out(1.6)' : 'power3.out', overwrite: 'auto' });
    };
    const onMove = (e) => {
      last = { x: e.clientX, y: e.clientY };
      xTo(e.clientX); yTo(e.clientY);
      show(!!e.target.closest('.gallery__btn'), e);
    };
    const onLeave = () => { last = null; show(false); };
    const onScroll = () => {
      if (!last) return;
      const el = document.elementFromPoint(last.x, last.y);
      show(!!(el && area.contains(el) && el.closest('.gallery__btn')));
    };
    const onClick = () => show(false); // lightbox opens over it
    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerleave', onLeave);
    area.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
      area.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
    };
  }, [areaRef, cursorRef]);
}

// 3 columns from 1000px, otherwise 2. Server render assumes 3; corrected before paint.
function useColumns() {
  const [n, setN] = useState(3);
  useLayoutEffect(() => {
    const get = () => (window.innerWidth >= 1000 ? 3 : 2);
    const onResize = () => setN(get());
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return n;
}

/**
 * Editorial gallery: columns drift at different speeds as you scroll.
 * props: items (defaults to the home gallery), showFilters, title/eyebrow, id,
 *        more – optional { href, label } button under the gallery (e.g. to /portfolio)
 */
export default function Portfolio({
  items: source = defaultGallery, showFilters = true,
  id = 'portfolio', eyebrow = portfolioIntro.eyebrow, title = portfolioIntro.title, italic = 'Portfolio',
  more = null,
}) {
  const [filter, setFilter] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);
  const triggerRefs = useRef({});
  const openerId = useRef(null);
  const gridRef = useRef(null);
  const cursorRef = useRef(null);
  useViewCursor(gridRef, cursorRef);
  const cols = useColumns();

  const all = useMemo(() => source.map((g) => (typeof g === 'string' ? { id: g, category: null } : g)), [source]);

  // Only show filters that actually contain work.
  const filters = useMemo(
    () => portfolioFilters.filter((f) => f.id === 'all' || all.some((g) => g.category === f.id)),
    [all]
  );

  const items = filter === 'all' ? all : all.filter((g) => g.category === filter);
  const columns = Array.from({ length: cols }, (_, c) => items.map((it, i) => ({ it, i })).filter(({ i }) => i % cols === c));

  useGsap(gridRef, () => {
    const colEls = gridRef.current.querySelectorAll('.gallery__col');
    const speeds = cols === 3 ? [-40, 90, -10] : [-20, 60];
    colEls.forEach((el, i) => {
      gsap.fromTo(el, { y: 0 }, {
        y: -speeds[i] || 0, ease: 'none',
        scrollTrigger: { trigger: gridRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });
    });
    gsap.from('.gallery__item', {
      y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06,
      scrollTrigger: { trigger: gridRef.current, start: 'top 85%', once: true },
    });
  }, [filter, cols]);

  useEffect(() => { ScrollTrigger.refresh(); }, [filter]);

  const closeLightbox = () => {
    setOpenIndex(null);
    requestAnimationFrame(() => triggerRefs.current[openerId.current]?.focus());
  };

  return (
    <section id={id} className="section portfolio" aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <Reveal><p className="eyebrow">{eyebrow}</p></Reveal>
            <SplitText id={`${id}-title`} className="section-title" text={title} italic={italic} />
          </div>
          {showFilters && filters.length > 1 && (
            <Reveal className="filters" role="group" aria-label="Filter portfolio">
              {filters.map((f) => (
                <button key={f.id} type="button" className="pf-filter" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label}
                </button>
              ))}
            </Reveal>
          )}
        </div>

        <p className="sr-only" aria-live="polite">Showing {items.length} {items.length === 1 ? 'image' : 'images'}</p>

        <div className={`gallery gallery--${cols}`} ref={gridRef}>
          {columns.map((col, c) => (
            <ul className="gallery__col" key={`${filter}-${cols}-${c}`}>
              {col.map(({ it, i }) => {
                const p = photo(it.id);
                if (!p) return null;
                return (
                  <li key={it.id} className="gallery__item">
                    <button
                      type="button"
                      className="gallery__btn"
                      ref={(el) => (triggerRefs.current[it.id] = el)}
                      onClick={() => { openerId.current = it.id; setOpenIndex(i); }}
                      aria-label={`Open image: ${p.alt}`}
                      aria-haspopup="dialog"
                    >
                      <Photo id={it.id} parallax={0.1} sizes="(min-width: 1000px) 33vw, 50vw" loader={i} />
                      <span className="gallery__view" aria-hidden="true">View</span>
                    </button>
                    {p.caption && <p className="gallery__caption">{p.caption}</p>}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>

        {more && (
          <Reveal className="portfolio__more">
            <a className="btn btn--outline" href={more.href}>{more.label}</a>
          </Reveal>
        )}
      </div>

      <span className="view-cursor" ref={cursorRef} aria-hidden="true">View</span>

      {openIndex !== null && (
        <Lightbox items={items.map((it) => ({ ...photo(it.id), id: it.id }))} index={openIndex} onIndex={setOpenIndex} onClose={closeLightbox} />
      )}
    </section>
  );
}
