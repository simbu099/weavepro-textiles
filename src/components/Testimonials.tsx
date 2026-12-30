import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS } from '../data/textiles';

const QUOTES = [
  {
    quote:
      'WeavePro Textiles has been our reliable partner for years. Their quality and service are truly outstanding!',
    name: 'Priya Sharma',
    role: 'Fashion Brand Owner',
    avatar: ASSETS.priyaAvatar,
  },
  {
    quote:
      'Consistent GSM, clean selvedges, and on-time container dispatches from Coimbatore across every seasonal run.',
    name: 'Karthik Nair',
    role: 'Sourcing Director, Apparel Group',
    avatar: ASSETS.priyaAvatar,
  },
  {
    quote:
      'Their indigo denim bolts and circular knits hold shade accuracy even after commercial garment washes.',
    name: 'Meera Krishnan',
    role: 'Production Lead, Export House',
    avatar: ASSETS.priyaAvatar,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % QUOTES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = QUOTES[active];

  return (
    <div
      className="flex h-full flex-col justify-between"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[#110B2E] sm:text-3xl">
          What Our Clients Say
        </h2>
        <p className="mt-1 text-sm text-[#5A5572]">
          Trusted by businesses worldwide for quality and reliability.
        </p>
      </div>

      <div className="perspective-1200 mt-6 min-h-[210px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, rotateX: -18, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, rotateX: 18, y: -20, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-purple-200/80 bg-white p-5 shadow-xl shadow-indigo-950/5 sm:p-7"
          >
            {/* Animated auto-advance progress bar */}
            <motion.div
              key={`bar-${active}-${paused}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: paused ? 0 : 1 }}
              transition={{ duration: 4.5, ease: 'linear' }}
              className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-[#2E1065] via-[#7C3AED] to-[#A855F7]"
            />

            <div className="flex items-start gap-2.5 sm:gap-3">
              <span className="select-none font-serif text-3xl leading-none text-[#4C1D95] sm:text-4xl">
                “
              </span>
              <p className="text-sm font-medium leading-relaxed text-[#140B3A] sm:text-lg">
                {current.quote}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-3.5 pl-4 sm:mt-6 sm:pl-7">
              <img
                src={current.avatar}
                alt={current.name}
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-purple-300"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#140B3A]">{current.name}</p>
                <p className="text-xs text-[#5A5572]">{current.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {QUOTES.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Show testimonial ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              active === idx ? 'w-8 bg-[#2E1065]' : 'w-2.5 bg-slate-300 hover:bg-purple-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}