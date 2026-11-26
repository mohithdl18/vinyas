'use client';

import { useRef } from 'react';
import { services, servicePages, testimonials } from '@/data/content';
import { photo } from '@/data/images';
import { gsap, useGsap } from '@/lib/motion';
import Photo from './Photo';
import Reveal from './Reveal';
import SplitText from './SplitText';
import WhatsAppButton from './WhatsAppButton';
import Portfolio from './Portfolio';
import Booking from './Booking';
import Marquee from './Marquee';

function ServiceHero({ page, svc }) {
  const ref = useRef(null);
  useGsap(ref, () => {
    gsap.fromTo('.shero__media', { clipPath: 'inset(12% 8% 12% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', delay: 0.15 });
    gsap.from('.shero__media img', { scale: 1.35, duration: 2.4, ease: 'expo.out', delay: 0.15 });
    gsap.fromTo('.shero__fade', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.9 });
    gsap.to('.shero__media img', {
      yPercent: 14, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('.shero__inner', {
      yPercent: -25, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom 30%', scrub: true },
    });
  });

  return (
    <section className="shero" id="top" ref={ref} aria-labelledby="shero-title">
      <div className="shero__media">
        <Photo id={page.heroImage} priority fill sizes="100vw" />
      </div>
      <div className="shero__shade" aria-hidden="true" />
      <div className="container shero__inner">
        <p className="shero__crumbs shero__fade">
          <a href="/#services">Services</a> <span aria-hidden="true">/</span> <span>{page.title}</span>
        </p>
        <p className="shero__num shero__fade" aria-hidden="true">{svc.number}</p>
        <SplitText as="h1" id="shero-title" className="shero__title" text={page.title} instant delay={0.7} tabIndex={-1} />
        <p className="shero__tagline shero__fade">{page.tagline}</p>
        <p className="shero__intro shero__fade">{page.intro}</p>
        <div className="shero__actions shero__fade">
          <WhatsAppButton variant="light" message={svc.message} label={svc.button} />
        </div>
      </div>
    </section>
  );
}

function Moments({ block }) {
  return (
    <section className="section moments" aria-labelledby="moments-title">
      <div className="container">
        <div className="section-head">
          <Reveal><p className="eyebrow">{block.eyebrow}</p></Reveal>
          <SplitText id="moments-title" className="section-title" text={block.title} />
        </div>
        <ol className="moments__grid">
          {block.items.map((m, i) => (
            <li key={m.title} className={`moment moment--${i + 1}`}>
              <Photo id={m.image} reveal revealDelay={i * 0.12} parallax={0.14} sizes="(min-width: 900px) 33vw, 100vw" />
              <div className="moment__text">
                <p className="moment__num" aria-hidden="true">0{i + 1}</p>
                <SplitText as="h3" className="moment__title" text={m.title} />
                <Reveal delay={120}><p>{m.copy}</p></Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Points({ block }) {
  return (
    <section className="section points" aria-labelledby="points-title">
      <div className="container points__grid">
        <div className="points__head">
          <Reveal><p className="eyebrow">{block.eyebrow}</p></Reveal>
          <SplitText id="points-title" className="section-title" text={block.title} />
        </div>
        <ul className={`points__list points__list--${block.items.length}`}>
          {block.items.map((p, i) => (
            <Reveal as="li" key={p.title} className="point" delay={i * 120}>
              <span className="point__num" aria-hidden="true">0{i + 1}</span>
              <h3 className="point__title">{p.title}</h3>
              <p>{p.copy}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Steps({ block }) {
  const ref = useRef(null);
  useGsap(ref, () => {
    gsap.fromTo('.steps__line span', { scaleX: 0 }, {
      scaleX: 1, ease: 'none', transformOrigin: 'left',
      scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 60%', scrub: true },
    });
  });
  return (
    <section className="section steps" aria-labelledby="steps-title" ref={ref}>
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal><p className="eyebrow eyebrow--light">{block.eyebrow}</p></Reveal>
          <SplitText id="steps-title" className="section-title" text={block.title} />
        </div>
        <div className="steps__line" aria-hidden="true"><span /></div>
        <ol className="steps__list">
          {block.items.map((s, i) => (
            <Reveal as="li" key={s.title} className="step" delay={i * 150}>
              <span className="step__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="step__title">{s.title}</h3>
              <p>{s.copy}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Feature({ block, svc }) {
  return (
    <section className="section feature" aria-labelledby="feature-title">
      <div className="container feature__grid">
        <div className="feature__media">
          <Photo id={block.image} reveal parallax={0.2} sizes="(min-width: 900px) 55vw, 100vw" />
        </div>
        <div className="feature__text">
          <Reveal><p className="eyebrow">{block.eyebrow}</p></Reveal>
          <SplitText id="feature-title" className="section-title" text={block.title} />
          <Reveal delay={120}><p className="lede">{block.copy}</p></Reveal>
          <Reveal delay={200}><WhatsAppButton variant="outline" message={svc.message} label={svc.button} /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Quote({ t }) {
  return (
    <section className="section squote" aria-label="Client review">
      <div className="container">
        <figure>
          <SplitText as="blockquote" className="squote__text" text={`“${t.quote}”`} />
          <Reveal delay={200}><figcaption>— {t.name}</figcaption></Reveal>
        </figure>
      </div>
    </section>
  );
}

function NextService({ slug }) {
  const slugs = Object.keys(servicePages);
  const nextSlug = slugs[(slugs.indexOf(slug) + 1) % slugs.length];
  const next = servicePages[nextSlug];
  return (
    <section className="next" aria-label="Next service">
      <a className="next__link" href={`/${nextSlug}`}>
        <span className="next__media"><Photo id={next.heroImage} parallax={0.25} fill sizes="100vw" /></span>
        <span className="next__shade" aria-hidden="true" />
        <span className="container next__inner">
          <span className="next__label">Next service</span>
          <span className="next__title">{next.title} <span aria-hidden="true">→</span></span>
        </span>
      </a>
    </section>
  );
}

export default function ServicePage({ slug }) {
  const page = servicePages[slug];
  const svc = services.find((s) => s.id === page.service);
  return (
    <>
      <ServiceHero page={page} svc={svc} />
      <Marquee items={[page.title, page.tagline.replace(/\.$/, ''), 'Vinyas Elegance', 'Sanjaynagar, Bangalore']} />
      {page.moments && <Moments block={page.moments} />}
      {page.points && <Points block={page.points} />}
      {page.steps && <Steps block={page.steps} />}
      {page.feature && <Feature block={page.feature} svc={svc} />}
      {page.gallery?.length > 0 && page.gallery.every((id) => photo(id)) && (
        <Portfolio items={page.gallery} showFilters={false} id="work" eyebrow="Portfolio" title="Recent work" italic="work" />
      )}
      {Number.isInteger(page.quote) && testimonials[page.quote] && <Quote t={testimonials[page.quote]} />}
      <NextService slug={slug} />
      <Booking message={svc.message} label={svc.button} />
    </>
  );
}
