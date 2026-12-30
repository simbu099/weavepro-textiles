import { useState } from 'react';
import { ArrowDown, ArrowRight, Play, X } from 'lucide-react';
import { ASSETS } from '../data/textiles';
import Hero3DBackground from './Hero3DBackground';

const HERO_SLIDES = [
  ASSETS.heroSpools,
  ASSETS.aboutYarn,
];

export default function Hero() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [showReel, setShowReel] = useState(false);

  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
   <section id="home" className="relative overflow-hidden bg-[#140B3A] text-white">
      <img
        src={HERO_SLIDES[slideIdx]}
        alt="WeavePro textile spools and woven fabric"
        className="h-[560px] w-full object-cover object-center opacity-60 sm:h-[620px]"
      />
      <Hero3DBackground />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140B3A]/95 via-[#140B3A]/65 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#3B0764]/95 via-[#140B3A]/45 to-transparent" />

      <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-between px-6 py-12 sm:py-16">
        <div className="max-w-2xl pt-4 sm:pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple-200">
            Innovating Textiles. Inspiring Tomorrow.
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            WeavePro Textiles
            <span className="block">Crafting Quality Fabrics</span>
            <span className="block">
              for a <span className="text-purple-300">Better World</span>
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            A leading textile manufacturer offering premium fabrics, garments and industrial textiles
            with unmatched quality.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-[#4C1D95] px-6 py-3 text-sm font-semibold text-white ring-1 ring-purple-300/30 transition hover:bg-[#5B21B6]"
            >
              Explore Our Products <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setShowReel(true)}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#140B3A]/85 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/15"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#140B3A]">
                <Play className="h-3 w-3 fill-current" />
              </span>
              Watch Video
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 text-xs font-medium text-purple-100/90 hover:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            Scroll Down
          </a>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-[#140B3A]/60 text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {showReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-3xl border border-white/15 bg-[#140B3A] p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Coimbatore Mill Walkthrough</h3>
              <button
                type="button"
                onClick={() => setShowReel(false)}
                className="rounded-lg p-1.5 text-purple-200 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm text-purple-100/80">
              High-speed ring spinning, automatic winding, shuttleless looms, and lab-certified GSM
              inspection across our 1.2M m/month facility.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}