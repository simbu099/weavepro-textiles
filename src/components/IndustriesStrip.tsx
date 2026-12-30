import { motion } from 'framer-motion';
import { Car, Factory, Home, Medal, PlusCircle, Shirt, Trophy } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import SpotlightBand from './SpotlightBand';

const INDUSTRIES = [
  { icon: Shirt, label: 'Fashion & Apparel' },
  { icon: Home, label: 'Home Textiles' },
  { icon: PlusCircle, label: 'Healthcare Textiles' },
  { icon: Factory, label: 'Industrial Use' },
  { icon: Trophy, label: 'Sportswear' },
  { icon: Car, label: 'Automotive Textiles' },
];

export default function IndustriesStrip() {
  return (
    <SpotlightBand id="industries" className="py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="shrink-0">
          <h2 className="text-2xl font-bold">Industries We Serve</h2>
          <p className="mt-1 text-xs text-indigo-200/80">
            Our textiles are trusted across various industries.
          </p>
          <a
            href="#contact"
            className="btn-3d mt-4 inline-flex rounded-full bg-gradient-to-r from-[#4C1D95] to-[#6D28D9] px-4 py-2 text-xs font-semibold text-white"
          >
            Explore Industries →
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {INDUSTRIES.map(({ icon: Icon, label }, idx) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -5, scale: 1.06 }}
              className="group flex flex-col items-center text-center"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 shadow-md transition duration-300 group-hover:border-purple-300/70 group-hover:bg-purple-500/25 group-hover:shadow-purple-500/30">
                <Icon className="h-5 w-5 text-purple-200 transition group-hover:text-white" />
              </div>
              <span className="mt-2 text-[11px] font-medium leading-tight text-indigo-100">
                {label}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="flex shrink-0 items-center justify-around gap-6 border-t border-white/15 pt-5 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
          <div className="text-center">
            <Shirt className="mx-auto h-5 w-5 text-purple-300" />
            <p className="mt-1 text-xl font-extrabold">
              <AnimatedCounter target={1} suffix="M+" />
            </p>
            <p className="text-[11px] text-indigo-200/75">Meters Produced Monthly</p>
          </div>
          <div className="text-center">
            <Medal className="mx-auto h-5 w-5 text-purple-300" />
            <p className="mt-1 text-xl font-extrabold">
              <AnimatedCounter target={99} suffix="%" />
            </p>
            <p className="text-[11px] text-indigo-200/75">Quality Rate</p>
          </div>
          <div className="text-center">
            <Factory className="mx-auto h-5 w-5 text-purple-300" />
            <p className="mt-1 text-xl font-extrabold">
              <AnimatedCounter target={100} suffix="+" />
            </p>
            <p className="text-[11px] text-indigo-200/75">Global Clients</p>
          </div>
        </div>
      </div>
    </SpotlightBand>
  );
}