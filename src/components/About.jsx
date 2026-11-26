'use client';

import { useRef } from 'react';
import { about } from '@/data/content';
import { slots } from '@/data/images';
import { gsap, useGsap } from '@/lib/motion';
import Photo from './Photo';
import Reveal from './Reveal';
import SplitText from './SplitText';

export default function About() {
  const ref = useRef(null);
  // Vinu's portrait appears only when a confirmed photo id is set in images.js (slots.artist).
  const hasPortrait = Boolean(slots.artist);
  const target = parseInt(about.proof.figure, 10);
  const suffix = about.proof.figure.replace(/^\d+/, '');

  useGsap(ref, () => {
    const num = ref.current.querySelector('.about__count');
    const counter = { v: 0 };
    gsap.to(counter, {
      v: target, duration: 2.2, ease: 'power3.out',
      scrollTrigger: { trigger: num, start: 'top 85%', once: true },
      onUpdate: () => { num.textContent = Math.round(counter.v); },
      onComplete: () => { num.textContent = target; },
    });
    gsap.from('.about__proof', {
      '--draw': 0, duration: 1.4, ease: 'expo.inOut',
      scrollTrigger: { trigger: '.about__proof', start: 'top 85%', once: true },
    });
  });

  const proof = (
    <>
      <span className="about__figure">
        <span className="about__count">{target}</span>{suffix}
        <span className="sr-only"> {about.proof.label}</span>
      </span>
      <span className="about__figlabel" aria-hidden="true">{about.proof.label}</span>
    </>
  );

  return (
    <section id="about" ref={ref} className={`section about ${hasPortrait ? 'about--portrait' : 'about--type'}`} aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__aside">
          {hasPortrait ? (
            <figure className="about__portrait">
              <Photo id={slots.artist} reveal parallax={0.12} sizes="(min-width: 900px) 40vw, 100vw" />
              <figcaption className="about__proof about__proof--overlay">{proof}</figcaption>
            </figure>
          ) : (
            <div className="about__proof">{proof}</div>
          )}
        </div>

        <div className="about__text">
          <Reveal><p className="eyebrow">{about.eyebrow}</p></Reveal>
          <SplitText id="about-title" className="section-title" text={about.title} italic="Vinu Gokul" />
          <div className="about__body">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 120}><p className={i === 0 ? 'lede' : ''}>{p}</p></Reveal>
            ))}
          </div>
          <Reveal delay={260}><p className="about__signature" aria-hidden="true">— Vinu Gokul</p></Reveal>
        </div>
      </div>
    </section>
  );
}
