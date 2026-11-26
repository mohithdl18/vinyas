'use client';

import Logo from './Logo';
import { business, footer, services } from '@/data/content';

export default function Footer() {
  const year = new Date().getFullYear();
  const links = [
    { label: 'WhatsApp', href: `https://wa.me/${business.whatsappNumber}`, detail: business.phoneDisplay, external: true },
    { label: 'Call', href: `tel:${business.phoneTel}`, detail: business.phoneDisplay },
    { label: 'Email', href: `mailto:${business.email}`, detail: business.email },
    { label: 'Instagram', href: business.instagram, detail: business.instagramHandle, external: true },
  ];

  return (
    <footer className="footer" id="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="wordmark wordmark--footer"><Logo /></p>
          <p className="footer__line">{footer.line}</p>
          <p className="footer__loc">{business.location}</p>
        </div>
        <nav className="footer__services" aria-label="Services">
          <p className="footer__label">Services</p>
          <ul>
            {services.map((s) => <li key={s.slug}><a href={`/${s.slug}`}>{s.title}</a></li>)}
          </ul>
        </nav>
        <ul className="footer__links">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="footer__label">{l.label}</span>
                <span className="footer__detail">{l.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="container footer__base">
        <p>© {year} {business.name}</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
