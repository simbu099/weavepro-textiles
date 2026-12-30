import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductsGrid from './components/ProductsGrid';
import WhyChooseUs from './components/WhyChooseUs';
import IndustriesStrip from './components/IndustriesStrip';
import Testimonials from './components/Testimonials';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F7FB] text-[#110B2E]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ProductsGrid />
        <WhyChooseUs />
        <IndustriesStrip />
        <section id="testimonials" className="silk-fade-bg py-16">
          <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Testimonials />
            </div>
            <div className="lg:col-span-5">
              <CtaSection />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}