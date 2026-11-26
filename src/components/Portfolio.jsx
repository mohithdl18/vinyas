'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { portfolioFilters, portfolioIntro } from '@/data/content';
import { gallery as defaultGallery, photo } from '@/data/images';
import { gsap, ScrollTrigger, useGsap } from '@/lib/motion';
import Photo from './Photo';
import Reveal from './Reveal';
import SplitText from './SplitText';
import Lightbox from './Lightbox';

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
 * props: items (defaults to the home gallery), showFilters, title/eyebrow, id
 */
export default function Portfolio({
  items: source = defaultGallery, showFilters = true,
  id = 'portfolio', eyebrow = portfolioIntro.eyebrow, title = portfolioIntro.title, italic = 'Portfolio',
}) {
  const [filter, setFilter] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);
  const triggerRefs = useRef({});
  const openerId = useRef(null);
  const gridRef = useRef(null);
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
      </div>

      {openIndex !== null && (
        <Lightbox items={items.map((it) => ({ ...photo(it.id), id: it.id }))} index={openIndex} onIndex={setOpenIndex} onClose={closeLightbox} />
      )}
    </section>
  );
}
