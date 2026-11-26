'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Photo from './Photo';
import { ArrowIcon, CloseIcon } from './Icons';
import { startScroll, stopScroll } from '@/lib/motion';

/**
 * Full-screen lightbox.
 * Keyboard: ←/→ previous/next, Escape closes, Tab stays inside the dialog.
 * Touch: horizontal swipe for previous/next.
 */
export default function Lightbox({ items, index, onIndex, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touch = useRef(null);
  const item = items[index];
  const count = items.length;

  const prev = () => onIndex((index - 1 + count) % count);
  const next = () => onIndex((index + 1) % count);

  useEffect(() => {
    stopScroll();
    document.body.classList.add('lightbox-open');
    closeRef.current?.focus();
    return () => { startScroll(); document.body.classList.remove('lightbox-open'); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
      else if (e.key === 'Tab') {
        const f = dialogRef.current.querySelectorAll('button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) (dx < 0 ? next : prev)();
  };

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio image viewer"
      ref={dialogRef}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="lightbox__bar">
        <p className="lightbox__count" aria-live="polite">
          {index + 1} / {count}{item.caption ? <span> · {item.caption}</span> : null}
        </p>
        <button ref={closeRef} type="button" className="lightbox__btn" onClick={onClose} aria-label="Close image viewer">
          <CloseIcon />
        </button>
      </div>

      <figure className="lightbox__stage" key={item.id} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <Photo slot={item} priority className="lightbox__photo" />
        <figcaption className="sr-only">{item.alt}</figcaption>
      </figure>

      {count > 1 && (
        <div className="lightbox__nav">
          <button type="button" className="lightbox__btn" onClick={prev} aria-label="Previous image">
            <ArrowIcon dir="left" />
          </button>
          <button type="button" className="lightbox__btn" onClick={next} aria-label="Next image">
            <ArrowIcon />
          </button>
        </div>
      )}
    </div>,
    document.body
  );
}
