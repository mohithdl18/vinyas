'use client';

import { useId, useRef, useState } from 'react';
import { booking, business } from '@/data/content';
import WhatsAppButton from './WhatsAppButton';
import Reveal from './Reveal';
import SplitText from './SplitText';
import { gsap, useGsap } from '@/lib/motion';
import { PlusIcon } from './Icons';

function AccordionItem({ q, a }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`acc__item ${open ? 'is-open' : ''}`}>
      <h4 className="acc__heading">
        <button
          type="button"
          className="acc__trigger"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{q}</span>
          <PlusIcon className="acc__icon" />
        </button>
      </h4>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className="acc__panel"
        inert={!open}
      >
        <div className="acc__inner"><p>{a}</p></div>
      </div>
    </div>
  );
}

/**
 * Final booking section. On service pages pass that service's WhatsApp message and button label.
 */
export default function Booking({ message = booking.primary.message, label = booking.primary.label }) {
  const ref = useRef(null);
  useGsap(ref, () => {
    // Gentle drift around centre, so the word always stays fully on screen.
    gsap.fromTo('.booking__ghost', { x: 0, xPercent: -47 }, {
      x: 0, xPercent: -53, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  return (
    <section id="book" className="booking" aria-labelledby="booking-title" ref={ref}>
      <span className="booking__ghost" aria-hidden="true">Elegance</span>
      <div className="container booking__grid">
        <div className="booking__main">
          <Reveal><p className="eyebrow eyebrow--light">Bookings</p></Reveal>
          <SplitText id="booking-title" className="booking__title" text={booking.title} italic="your look." />
          <Reveal delay={120}><p className="booking__copy">{booking.copy}</p></Reveal>
          <Reveal delay={200} className="booking__actions">
            <WhatsAppButton variant="light" message={message} label={label} />
            <a className="btn btn--ghost-light" href={`tel:${business.phoneTel}`}>
              <span>{booking.secondary.label}</span>
            </a>
          </Reveal>
          <p className="booking__number">
            WhatsApp &amp; phone: <a href={`tel:${business.phoneTel}`}>{business.phoneDisplay}</a>
          </p>
        </div>

        <Reveal className="booking__details" delay={100}>
          <h3 className="booking__details-title">{booking.detailsTitle}</h3>
          <div className="acc">
            {booking.details.map((d) => <AccordionItem key={d.q} {...d} />)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
