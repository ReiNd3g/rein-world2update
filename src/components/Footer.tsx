import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink-950 py-16">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink-950" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center text-center">
          <h3 className="font-display text-2xl font-bold text-white">Rein's World II</h3>
          <p className="mt-3 max-w-md font-body text-sm italic leading-relaxed text-white/40">
            Designed, experimented, coded, imagined, and occasionally overthought.
          </p>

          {/* Links */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <a
              href="https://rein-world1.vercel.app/"
              data-cursor="open"
              className="font-body text-sm text-white/50 transition-colors hover:text-white"
            >
              Main Portfolio
            </a>
            <a
              href="minbhonethant234@gmail.com"
              data-cursor="hover"
              className="font-body text-sm text-white/50 transition-colors hover:text-white"
            >
              Contact
            </a>
          </div>

          {/* Socials */}
          <div className="mt-6 flex items-center gap-3">
            {[
              { icon: Github, label: 'GitHub' },
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Mail, label: 'Email' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="https://github.com/ReiNd3g"
                data-cursor="open"
                aria-label={label}
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-white/50 transition-all duration-300 hover:scale-110 hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="mt-12 h-px w-full max-w-xs bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="mt-6 flex flex-col items-center gap-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-white/30">
              © {new Date().getFullYear()} — Rein's World II
            </p>
            <button
              onClick={scrollTop}
              data-cursor="hover"
              className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-white/40 transition-colors hover:text-white/70"
            >
              Back to top
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 transition-transform duration-300 group-hover:-translate-y-0.5">
                <ArrowUp size={12} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
