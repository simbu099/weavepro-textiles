import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  {
    id: 'about',
    label: 'About',
    href: '#about',
    dropdown: [
      { label: 'Our Mill Story', href: '#about' },
      { label: 'Why Choose Us', href: '#why-us' },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    href: '#products',
    dropdown: [
      { label: 'Fabrics', href: '#products' },
      { label: 'Garments', href: '#products' },
      { label: 'Industrial Textiles', href: '#products' },
      { label: 'Knitted Fabrics', href: '#products' },
      { label: 'Denim Fabrics', href: '#products' },
    ],
  },
  { id: 'why-us', label: 'Quality', href: '#why-us' },
  { id: 'industries', label: 'Industries', href: '#industries' },
  { id: 'testimonials', label: 'Clients', href: '#testimonials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (window.scrollY < 160) {
        setActive('home');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['about', 'products', 'why-us', 'industries', 'testimonials', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-purple-200/70 bg-white/85 py-2.5 shadow-lg shadow-indigo-950/10 backdrop-blur-xl'
          : 'border-b border-slate-200/70 bg-white/95 py-3.5 backdrop-blur-md'
      }`}
    >
      {/* Glowing Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#2E1065] via-[#7C3AED] to-[#38BDF8]"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a
          href="#home"
          onClick={() => setActive('home')}
          className="group flex items-center gap-2.5"
        >
          <motion.span
            whileHover={{ rotateY: 180, scale: 1.08 }}
            transition={{ duration: 0.55 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6D28D9] via-[#4C1D95] to-[#140B3A] text-base font-extrabold text-white shadow-md shadow-purple-900/30"
          >
            W
          </motion.span>
          <div className="leading-tight">
            <span className="block text-base font-bold text-[#140B3A] transition group-hover:text-[#5B21B6]">
              WeavePro
            </span>
            <span className="block text-[11px] font-medium text-slate-500">Textiles</span>
          </div>
        </a>

        {/* Desktop Floating Pill Nav with Sliding Active Indicator */}
        <nav className="hidden items-center gap-1 rounded-full border border-purple-200/70 bg-slate-100/75 p-1.5 text-sm font-medium text-slate-700 shadow-inner shadow-indigo-950/5 backdrop-blur-md lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => item.dropdown && setOpenMenu(item.id)}
                onMouseLeave={() => item.dropdown && setOpenMenu(null)}
              >
                <a
                  href={item.href}
                  onClick={() => setActive(item.id)}
                  className={`relative z-10 flex items-center gap-1 rounded-full px-4 py-1.5 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'hover:text-[#2E1065]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#2E1065] to-[#5B21B6] shadow-md shadow-purple-900/30"
                    />
                  )}
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        openMenu === item.id ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </a>

                <AnimatePresence>
                  {item.dropdown && openMenu === item.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full mt-3 w-52 rounded-2xl border border-purple-100 bg-white/95 p-2 shadow-2xl shadow-indigo-950/15 backdrop-blur-xl"
                    >
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={() => {
                            setActive(sub.href.replace('#', ''));
                            setOpenMenu(null);
                          }}
                          className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-purple-50 hover:pl-4 hover:text-[#2E1065]"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <a
          href="#contact"
          onClick={() => setActive('contact')}
          className="btn-3d hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#2E1065] to-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white lg:inline-flex"
        >
          Get a Quote <ArrowRight className="h-4 w-4" />
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-xl border border-slate-200 p-2 text-[#140B3A] lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-4 text-sm font-medium text-slate-800">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActive(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-xl px-3 py-2 ${
                    active === item.id ? 'bg-[#2E1065] text-white' : 'hover:bg-purple-50'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}