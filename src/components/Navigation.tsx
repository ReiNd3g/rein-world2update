import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/content';
import { useActiveSection, useScrollProgress } from '@/hooks/useScroll';

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navItems.map((n) => n.target));
  const progress = useScrollProgress();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (target: string) => {
    setOpen(false);
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll progress */}
      <div className="fixed left-0 top-0 z-[80] h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-accent-blue via-accent-violet to-accent-magenta transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Desktop nav */}
      <nav
        className={`fixed left-1/2 top-4 z-[70] -translate-x-1/2 transition-all duration-500 ${
          scrolled ? 'w-[min(92vw,680px)]' : 'w-[min(92vw,720px)]'
        }`}
      >
        <div className="glass flex items-center justify-between rounded-full px-5 py-2.5">
          <button
            onClick={() => go('hero')}
            className="flex items-center gap-2"
            data-cursor="hover"
            aria-label="Go to home"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue to-accent-violet font-display text-xs font-bold text-white">
              R
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-white/90 sm:block">
              Rein's World II
            </span>
          </button>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => go(item.target)}
                data-cursor="hover"
                className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  active === item.target ? 'text-white' : 'text-white/50 hover:text-white/80'
                }`}
              >
                {active === item.target && (
                  <span className="absolute inset-0 rounded-full bg-white/10" />
                )}
                <span className="relative">{item.label}</span>
              </button>
            ))}
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-full p-2 text-white/80 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-[65] flex flex-col items-center justify-center gap-6 bg-ink-950/95 backdrop-blur-xl md:hidden">
          {navItems.map((item, i) => (
            <button
              key={item.target}
              onClick={() => go(item.target)}
              className="font-display text-3xl font-semibold text-white/80 transition-colors hover:text-white"
              style={{ animation: `fadeInUp 0.4s ease ${i * 0.06}s both` }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}