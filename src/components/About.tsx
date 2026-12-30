import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Gem, Globe2, Users } from 'lucide-react';
import { ASSETS } from '../data/textiles';
import AnimatedCounter from './AnimatedCounter';

const CHECKLIST = [
  'Superior Quality Fabrics',
  'Advanced Manufacturing',
  'Sustainable Practices',
  'On-Time Delivery',
];

const STATS = [
  { icon: Gem, target: 25, suffix: '+', label: 'Years of Expertise' },
  { icon: Users, target: 500, suffix: '+', label: 'Happy Clients' },
  { icon: Globe2, target: 50, suffix: '+', label: 'Countries Served' },
];

export default function About() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, shineX: 50, shineY: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 16,
      rotateY: (px - 0.5) * 16,
      shineX: px * 100,
      shineY: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0, shineX: 50, shineY: 50 });

  return (
    <section id="about" className="silk-fade-bg py-20 text-[#110B2E]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
        <div className="perspective-1200 lg:col-span-4">
          <div
            onMouseMove={handleMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 0.2s ease-out',
            }}
            className="relative overflow-hidden rounded-[28px] border-4 border-white shadow-2xl shadow-indigo-950/15"
          >
            <img
              src={ASSETS.aboutYarn}
              alt="Colored yarn cones in WeavePro facility"
              className="aspect-[4/3] h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-overlay"
              style={{
                background: `radial-gradient(circle at ${tilt.shineX}% ${tilt.shineY}%, rgba(255,255,255,0.55), transparent 55%)`,
              }}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4C1D95]">
            About WeavePro
          </p>
          <h2 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">
            Premium Textile Solutions for Every Need
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5A5572]">
            At WeavePro Textiles, we combine innovation, advanced technology and skilled
            craftsmanship to deliver high-quality textiles for fashion, industry and lifestyle.
          </p>

          <ul className="mt-5 space-y-2.5">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#110B2E]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3B0764] text-white">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a
            href="#products"
            className="btn-3d mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2E1065] to-[#5B21B6] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Know More <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="space-y-6 border-t border-slate-200 pt-6 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {STATS.map(({ icon: Icon, target, suffix, label }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-100 text-[#3B0764] shadow-sm">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#140B3A]">
                  <AnimatedCounter target={target} suffix={suffix} />
                </p>
                <p className="text-xs font-medium text-[#5A5572]">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}