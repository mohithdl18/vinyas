'use client';
// Loading state for a photo card: line-drawn makeup items that draw themselves
// in one after another (lipstick → brush → compact → mascara → perfume) until
// the photo arrives. `start` picks which item a card opens with, so neighbouring
// cards don't animate in lockstep. Pure CSS animation (see .mk-loader in globals.css).

const STEP = 1.6; // seconds each item is on screen (matches the 8s loop in CSS)

const Lipstick = () => (
  <>
    <path d="M26 26 V13 Q26 10 29 9 L38 5.5 V26" />
    <path d="M24 26 H40 V34 H24 Z" />
    <path d="M22 34 H42 V58 Q42 59 41 59 H23 Q22 59 22 58 Z" />
    <path d="M27 40 V53" className="mk__soft" />
  </>
);

const Brush = () => (
  <g transform="rotate(32 32 34)">
    <path d="M29.5 26 C25 19 26 11 32 5 C38 11 39 19 34.5 26" />
    <path d="M32 9 V21" className="mk__soft" />
    <path d="M29 26 H35 V33 H29 Z" />
    <path d="M30 33 L30.8 60 Q32 61.5 33.2 60 L34 33" />
  </g>
);

const Compact = () => (
  <>
    <circle cx="32" cy="19" r="12.5" />
    <circle cx="32" cy="19" r="9" className="mk__soft" />
    <path d="M27 15 Q29 13 31 13" className="mk__soft" />
    <path d="M29 31.5 H35" />
    <circle cx="32" cy="45" r="12.5" />
    <circle cx="32" cy="45" r="8" />
    <path d="M28.5 42 Q30 40.5 32 40.5" className="mk__soft" />
  </>
);

const Mascara = () => (
  <>
    <path d="M18 27 Q18 24 21 24 H27 Q30 24 30 27 V57 Q30 59 28 59 H20 Q18 59 18 57 Z" />
    <path d="M18 31 H30" className="mk__soft" />
    <path d="M38 36 H47 V57 Q47 59 45 59 H40 Q38 59 38 57 Z" />
    <path d="M42.5 36 V20" />
    <path d="M40.5 20 Q40.5 6 42.5 5 Q44.5 6 44.5 20 Z" />
    <path d="M39 9 H46 M38.5 12.5 H46.5 M38.5 16 H46.5" className="mk__soft" />
  </>
);

const Perfume = () => (
  <>
    <path d="M26 14 H38 Q39 14 39 15 V23 H25 V15 Q25 14 26 14 Z" />
    <path d="M28 23 H36 V29 H28 Z" />
    <path d="M24 29 H40 Q46 29 46 35 V53 Q46 59 40 59 H24 Q18 59 18 53 V35 Q18 29 24 29 Z" />
    <path d="M23 50 Q23 54 27 54" className="mk__soft" />
    <path d="M50 8 V16 M46 12 H54" className="mk__soft" />
  </>
);

const ITEMS = [Lipstick, Brush, Compact, Mascara, Perfume];

export default function MakeupLoader({ start = 0, hidden = false }) {
  const s = ((start % ITEMS.length) + ITEMS.length) % ITEMS.length;
  return (
    <div className={`mk-loader${hidden ? ' is-done' : ''}`} aria-hidden="true">
      <svg className="mk-loader__art" viewBox="0 0 64 64" fill="none">
        {ITEMS.map((Item, i) => {
          const order = (i - s + ITEMS.length) % ITEMS.length;
          return (
            <g key={i} className={`mk${order === 0 ? ' mk--first' : ''}`} style={{ '--d': `${order * STEP}s` }}>
              <Item />
            </g>
          );
        })}
      </svg>
      <span className="mk-loader__bar" />
    </div>
  );
}
