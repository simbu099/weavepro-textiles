import { motion } from 'framer-motion';
import { Award, Handshake, Leaf, Lightbulb } from 'lucide-react';
import { ASSETS } from '../data/textiles';

const PILLARS = [
  { icon: Award, label: 'Exceptional Quality' },
  { icon: Lightbulb, label: 'Innovative Designs' },
  { icon: Handshake, label: 'Reliable Partnership' },
  { icon: Leaf, label: 'Eco-Friendly Production' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="silk-fade-bg overflow-hidden py-16 text-[#110B2E]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4C1D95]">
              Why Choose Us
            </p>
            <h2 className="mt-1 text-3xl font-bold">Your Trusted Textile Partner</h2>
            <p className="mt-2 max-w-2xl text-sm text-[#5A5572]">
              We are committed to quality, innovation and customer satisfaction, helping your business
              grow with the best textile solutions.
            </p>
            <a
              href="#contact"
              className="btn-3d mt-4 inline-flex rounded-full bg-gradient-to-r from-[#2E1065] to-[#5B21B6] px-5 py-2 text-xs font-semibold text-white"
            >
              Partner With Us →
            </a>
          </motion.div>

          <div className="mt-8 grid grid-cols-2 divide-y divide-slate-200 border-t border-slate-200 pt-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {PILLARS.map(({ icon: Icon, label }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6, scale: 1.04 }}
                className="group flex flex-col items-center px-3 py-3 text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100/80 text-[#3B0764] shadow-sm transition group-hover:bg-[#3B0764] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="mt-2.5 text-xs font-semibold text-[#140B3A]">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4"
        >
          <div className="group overflow-hidden rounded-[28px] border-4 border-white shadow-xl shadow-indigo-950/10">
            <img
              src={ASSETS.whyCotton}
              alt="Fresh natural cotton bolls"
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}