import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Reviews from '@/components/Reviews';
import Booking from '@/components/Booking';

export default function HomePage() {
  return (
    <>
      {/* Hero stays pinned while About slides up over it (see .hero-stack in globals.css). */}
      <div className="hero-stack">
        <Hero />
        <About />
      </div>
      <Marquee />
      <Services />
      <Portfolio more={{ href: '/portfolio', label: 'Explore the full portfolio' }} />
      <Reviews />
      <Booking />
    </>
  );
}
