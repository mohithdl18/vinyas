'use client';
// Full portfolio page (/portfolio): every look in one filterable gallery.
import { useRef } from 'react';
import { fullGallery } from '@/data/images';
import { gsap, useGsap } from '@/lib/motion';
import Photo from './Photo';
import SplitText from './SplitText';
import Portfolio from './Portfolio';
import Booking from './Booking';

const BANNER_PHOTO = 'blueSilkDoorway';

function PortfolioHero({ count }) {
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
    <section className="shero shero--portfolio" id="top" ref={ref} aria-labelledby="shero-title">
      <div className="shero__media">
        <Photo id={BANNER_PHOTO} priority fill sizes="100vw" />
      </div>
      <div className="shero__shade" aria-hidden="true" />
      <div className="container shero__inner">
        <p className="shero__crumbs shero__fade">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <span>Portfolio</span>
        </p>
        <SplitText as="h1" id="shero-title" className="shero__title" text="The Portfolio" italic="Portfolio" instant delay={0.7} tabIndex={-1} />
        <p className="shero__tagline shero__fade">Every look, in one place.</p>
        <p className="shero__intro shero__fade">
          Bridal, editorial and everyday looks by Vinu Gokul. {count} photographs; filter by occasion or open any image to see it up close.
        </p>
      </div>
    </section>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero count={fullGallery.length} />
      <Portfolio items={fullGallery} id="gallery" eyebrow="Gallery" title="Every look" italic="look" />
      <Booking />
    </>
  );
}
