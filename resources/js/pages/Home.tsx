import { useState, useEffect } from 'react';
import Nav from '@/components/Nav';
import MenuOverlay from '@/components/MenuOverlay';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import CTABanner from '@/components/CTABanner';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the hash changes (link tap)
  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);

  return (
    <>
      <Nav
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen((v) => !v)}
      />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Projects />
        <WhyUs />
        <Testimonials />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
