'use client';

import { services, servicesIntro } from '@/data/content';
import Photo from './Photo';
import Reveal from './Reveal';
import SplitText from './SplitText';
import WhatsAppButton from './WhatsAppButton';

function ServiceText({ s }) {
  return (
    <div className="service__text">
      <Reveal><p className="service__num" aria-hidden="true">{s.number}</p></Reveal>
      <SplitText as="h3" id={`svc-${s.id}`} className="service__title" text={s.title} />
      <Reveal delay={120}><p className="service__copy">{s.copy}</p></Reveal>
      <Reveal delay={200} className="service__actions">
        <WhatsAppButton variant="outline" message={s.message} label={s.button} />
        <a className="link-arrow" href={`/${s.slug}`}>
          Explore {s.title}
        </a>
      </Reveal>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <Reveal><p className="eyebrow">{servicesIntro.eyebrow}</p></Reveal>
          <SplitText id="services-title" className="section-title" text={servicesIntro.title} italic="occasion" />
        </div>

        {services.map((s) => {
          const [a, b] = s.images;
          return (
            <article key={s.id} className={`service service--${s.layout}`} aria-labelledby={`svc-${s.id}`}>
              {/* Each layout is a different composition from the same collection. */}
              {s.layout === 'feature' && (
                <>
                  <div className="service__media">
                    <a href={`/${s.slug}`} className="service__link" tabIndex={-1} aria-hidden="true">
                      <Photo id={a} reveal parallax={0.16} className="service__img-main" sizes="(min-width: 900px) 45vw, 100vw" />
                    </a>
                    {b && <Photo id={b} reveal revealDelay={0.25} parallax={0.1} className="service__img-inset" sizes="(min-width: 900px) 18vw, 40vw" />}
                  </div>
                  <ServiceText s={s} />
                </>
              )}
              {s.layout === 'offset' && (
                <>
                  <ServiceText s={s} />
                  <div className="service__media">
                    <a href={`/${s.slug}`} className="service__link" tabIndex={-1} aria-hidden="true">
                      <Photo id={a} reveal parallax={0.18} className="service__img-main" sizes="(min-width: 900px) 36vw, 100vw" />
                    </a>
                  </div>
                </>
              )}
              {s.layout === 'pair' && (
                <>
                  <div className="service__media">
                    <a href={`/${s.slug}`} className="service__link service__img-main" tabIndex={-1} aria-hidden="true">
                      <Photo id={a} reveal parallax={0.14} sizes="(min-width: 900px) 30vw, 60vw" />
                    </a>
                    {b && <Photo id={b} reveal revealDelay={0.2} parallax={0.2} className="service__img-second" sizes="(min-width: 900px) 24vw, 40vw" />}
                  </div>
                  <ServiceText s={s} />
                </>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
