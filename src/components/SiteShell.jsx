'use client';
// App shell: smooth scrolling (Lenis), page-change curtain, and link handling.
//
//   /bridal-makeup, /photoshoot-makeup, /everyday-glam → service pages (real Next.js routes)
//   /#about, /#portfolio … → home page, scrolled to that section
//   #top → top of the current page
//
// Every internal <a href="/…"> or <a href="#…"> is intercepted: links to the
// current page scroll smoothly; links to another page play the curtain, swap
// the page with the App Router, then reveal it at the right scroll position.
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Header from './Header';
import Logo from './Logo';
import Footer from './Footer';
import MobileBookBar from './MobileBookBar';
import { serviceSlugs } from '@/data/content';
import { RouteCtx } from '@/lib/route';
import { gsap, ScrollTrigger, initSmoothScroll, reducedMotion, resizeScroll, scrollToTarget } from '@/lib/motion';


const routeFor = (pathname) => {
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  return serviceSlugs.includes(slug) ? slug : slug === '' ? 'home' : slug;
};

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const route = routeFor(pathname);
  const curtainRef = useRef(null);
  const busy = useRef(false);
  const pending = useRef(null); // { section, resolve } while a page swap is in flight
  const prevPath = useRef(pathname);

  useEffect(() => { initSmoothScroll(); }, []);

  // Warm up the other pages so the swap under the curtain is instant.
  useEffect(() => {
    ['/', '/portfolio', ...serviceSlugs.map((s) => `/${s}`)].forEach((p) => router.prefetch(p));
  }, [router]);

  // After a page swap: jump to the right place and refresh scroll animations.
  const settle = useCallback((section) => {
    resizeScroll();
    scrollToTarget(section || 0, { immediate: true });
    ScrollTrigger.refresh();
    // Re-check once layout and fonts have settled.
    if (section) requestAnimationFrame(() => setTimeout(() => scrollToTarget(section, { immediate: true }), 60));
    // Move focus to the new page's main heading for keyboard and screen-reader users.
    if (!section) document.querySelector('main h1')?.focus({ preventScroll: true });
  }, []);

  // The new page has committed (its own GSAP setups have already run).
  useLayoutEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    const p = pending.current;
    if (p) {
      pending.current = null;
      settle(p.section);
      p.resolve();
    } else {
      // Back/forward buttons: keep animations in sync with the new page.
      requestAnimationFrame(() => { resizeScroll(); ScrollTrigger.refresh(); });
    }
  }, [pathname, settle]);

  const navigate = useCallback(async (href, section) => {
    busy.current = true;
    const swapped = new Promise((resolve) => {
      pending.current = { section, resolve };
    });
    // Safety net: never leave the curtain down if navigation stalls.
    const timeout = new Promise((resolve) => setTimeout(resolve, 5000));
    const curtain = curtainRef.current;

    if (reducedMotion() || !curtain) {
      router.push(href, { scroll: false });
      await Promise.race([swapped, timeout]);
      busy.current = false;
      return;
    }

    const mark = curtain.querySelector('.curtain__mark');
    await gsap.timeline()
      .set(curtain, { display: 'flex', yPercent: 100 })
      .to(curtain, { yPercent: 0, duration: 0.6, ease: 'expo.inOut' })
      .fromTo(mark, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'expo.out' }, '-=0.2');

    router.push(href, { scroll: false });
    await Promise.race([swapped, timeout]);
    pending.current = null;

    await gsap.timeline()
      .to(curtain, { yPercent: -100, duration: 0.75, ease: 'expo.inOut', delay: 0.15 })
      .set(curtain, { display: 'none' });
    busy.current = false;
  }, [router]);

  // Intercept in-site links so they scroll smoothly and route with the curtain.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const raw = a.getAttribute('href');
      if (!raw.startsWith('/') && !raw.startsWith('#')) return;
      if (raw === '#main') return; // skip link
      const url = new URL(raw, window.location.href);
      if (url.origin !== window.location.origin) return;

      e.preventDefault();
      if (busy.current) return;
      const hash = decodeURIComponent(url.hash.replace(/^#/, ''));
      const section = hash && hash !== 'top' && hash !== 'home' ? hash : null;

      if (url.pathname === window.location.pathname) {
        // Same page: scroll to the section (or the top).
        if (section && document.getElementById(section)) scrollToTarget(section);
        else scrollToTarget(0);
        return;
      }
      navigate(url.pathname + (section ? `#${section}` : ''), section);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  // First load straight to a section (e.g. a shared link to /#portfolio).
  useEffect(() => {
    const h = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (h && h !== 'top') setTimeout(() => scrollToTarget(h, { immediate: true }), 120);
  }, []);

  return (
    <RouteCtx.Provider value={{ route }}>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileBookBar key={`bar-${pathname}`} />
      <div className="curtain" ref={curtainRef} aria-hidden="true">
        <span className="curtain__mark"><Logo title="" /></span>
      </div>
    </RouteCtx.Provider>
  );
}
