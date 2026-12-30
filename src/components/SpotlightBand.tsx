import { useRef, type ReactNode } from 'react';

interface SpotlightBandProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export default function SpotlightBand({ id, children, className = '' }: SpotlightBandProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <section
      id={id}
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={
        {
          '--spot-x': '50%',
          '--spot-y': '50%',
        } as React.CSSProperties
      }
      className={`group/band relative overflow-hidden bg-[#140B3A] text-white ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/band:opacity-100"
        style={{
          background:
            'radial-gradient(520px circle at var(--spot-x) var(--spot-y), rgba(139, 92, 246, 0.22), transparent 65%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}