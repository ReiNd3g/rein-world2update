import { worlds } from '@/data/content';
import { useInView } from '@/hooks/useScroll';

export default function WorldsIntro() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="worlds-intro" className="relative min-h-screen overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-900" />

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p
            className="mb-4 font-mono text-[10px] uppercase tracking-[0.5em] text-white/30 transition-all duration-700"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)' }}
          >
            Six Creative Worlds
          </p>
          <h2
            className="font-display text-[clamp(2rem,7vw,6rem)] font-black leading-[0.86] tracking-[-0.045em] transition-all duration-700 delay-150"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)' }}
          >
            <span className="block text-white/90">ENTER THE</span>
            <span className="block bg-gradient-to-r from-accent-blue via-accent-violet to-accent-magenta bg-clip-text text-transparent">
              CREATIVE UNIVERSE
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {worlds.map((world, i) => {
            const artwork: Record<string, string> = {
              graphic: '/world-cards/graphic-design.png',
              web: '/world-cards/web-uiux.png',
              fashion: '/world-cards/ai-fashion.png',
              visuals: '/world-cards/visual-playground.png',
              music: '/world-cards/ai-music.png',
              video: '/world-cards/video-lab.png',
            };

            return (
              <a
                key={world.id}
                href={`#world-${world.id}`}
                data-cursor="view"
                data-cursor-label="Enter"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(`world-${world.id}`)?.scrollIntoView({ behavior: 'smooth' });
                }}
                aria-label={`Explore World ${world.index}: ${world.title}`}
                className="group relative isolate aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-ink-900 transition-all duration-500 hover:-translate-y-1 hover:border-white/25"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(30px)',
                  transitionDelay: `${300 + i * 80}ms`,
                }}
              >
                <img
                  src={artwork[world.id]}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/90" />

                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 md:p-5">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.3em]"
                    style={{ color: world.accent }}
                  >
                    World {world.index}
                  </span>
                  <span className="rounded-full border border-white/25 bg-black/20 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/70 backdrop-blur-sm">
                    {world.glyph}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <h3 className="font-display text-base font-bold leading-tight text-white md:text-xl">
                    {world.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 font-body text-xs leading-relaxed text-white/65">
                    {world.subtitle}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">Explore world</span>
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/35 text-white transition-all duration-300 group-hover:border-transparent group-hover:text-ink-950"
                      style={{ backgroundColor: 'transparent' }}
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                    </span>
                  </div>
                </div>
                <span
                  className="absolute bottom-[3.7rem] right-5 h-px w-0 transition-all duration-500 group-hover:w-10"
                  style={{ backgroundColor: world.accent }}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
