import { motion } from 'framer-motion';
import { ArrowRight, Cog, Layers, Scissors, Shirt } from 'lucide-react';
import { PRODUCTS } from '../data/textiles';
import SpotlightBand from './SpotlightBand';

const SHORT_LABELS: Record<string, { label: string; icon: typeof Layers }> = {
  fabrics: { label: 'Fabrics', icon: Layers },
  garments: { label: 'Garments', icon: Shirt },
  industrial: { label: 'Industrial Textiles', icon: Cog },
  knitted: { label: 'Knitted Fabrics', icon: Shirt },
  denim: { label: 'Denim Fabrics', icon: Scissors },
};

export default function ProductsGrid() {
  // Duplicate array for seamless infinite scrolling loop
  const loopedProducts = [...PRODUCTS, ...PRODUCTS];

  return (
    <SpotlightBand id="products" className="py-16">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-purple-600/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-200">
              Our Products
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight">
              Wide Range of Textile Products
            </h2>
            <p className="mt-1 text-sm text-indigo-100/80">
              From fabrics to finished garments, we deliver excellence in every thread.
            </p>
          </div>
          <a
            href="#contact"
            className="btn-3d inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"
          >
            View All Products <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      {/* Continuous Rotating 3D Product Strip */}
      <div className="product-marquee-wrapper perspective-1200 relative mt-10 overflow-hidden py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#140B3A] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#140B3A] to-transparent sm:w-28" />

        <div className="product-marquee-track gap-5 px-4">
          {loopedProducts.map((product, idx) => {
            const meta = SHORT_LABELS[product.id] ?? { label: product.title, icon: Layers };
            const Icon = meta.icon;
            return (
              <motion.a
                key={`${product.id}-${idx}`}
                href="#contact"
                whileHover={{ y: -10, rotateY: 6, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative w-64 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#1B1340] shadow-xl shadow-black/30 hover:border-purple-400/70 sm:w-72"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-60 w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140B3A]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#140B3A]/90 px-3.5 py-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/40 to-indigo-500/30 text-purple-200">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="truncate text-xs font-semibold text-white">{meta.label}</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-purple-300 transition group-hover:translate-x-1" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </SpotlightBand>
  );
}