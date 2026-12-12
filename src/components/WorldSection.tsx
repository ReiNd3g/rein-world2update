import type { World } from '@/data/content';
import { useInView } from '@/hooks/useScroll';

interface Props {
  world: World;
  children: React.ReactNode;
  variant?: 'default' | 'tech' | 'fashion' | 'surreal' | 'music' | 'cinema';
}

export default function WorldSection({ world, children, variant = 'default' }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  const variantBg: Record<string, string> = {
    default: 'from-ink-950 via-ink-900 to-ink-950',
    tech: 'from-ink-950 via-ink-900 to-ink-950',
    fashion: 'from-ink-950 via-ink-900 to-ink-950',
    surreal: 'from-ink-950 via-ink-900 to-ink-950',
    music: 'from-ink-950 via-ink-900 to-ink-950',
    cinema: 'from-ink-950 via-ink-900 to-ink-950',
  };

  return (
    <section
      id={`world-${world.id}`}
      aria-labelledby={`world-title-${world.id}`}
      className={`world-section relative ${inView ? 'is-visible' : ''} ${variant === 'fashion' ? 'overflow-clip' : 'overflow-hidden'} bg-gradient-to-b ${variantBg[variant]} py-24 md:py-32`}
    >
      {/* Accent glow */}
      <div
        className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full opacity-10 blur-3xl transition-opacity duration-1000"
        style={{ background: world.accent }}
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3">
            <span
              className="font-display text-[clamp(4rem,12vw,10rem)] font-extrabold leading-none transition-all duration-700"
              style={{
                opacity: inView ? 0.12 : 0,
                color: world.accent,
                transform: inView ? 'translateX(0)' : 'translateX(-30px)',
              }}
            >
              {world.index}
            </span>
            <div className="flex flex-col">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.4em] transition-all duration-500 delay-200"
                style={{
                  opacity: inView ? 1 : 0,
                  color: world.accent,
                  transform: inView ? 'translateY(0)' : 'translateY(10px)',
                }}
              >
                World {world.index}
              </span>
              <h2
                id={`world-title-${world.id}`}
                className="font-display text-[clamp(2rem,5.6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-balance transition-all duration-700 delay-300"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                {world.title}
              </h2>
            </div>
          </div>

          <p
            className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-white/50 transition-all duration-700 delay-500"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)' }}
          >
            {world.description}
          </p>

          {/* Skills + tools */}
          <div
            className="mt-6 flex flex-wrap gap-2 transition-all duration-700 delay-700"
            style={{ opacity: inView ? 1 : 0 }}
          >
            {world.skills.map((s) => (
              <span
                key={s}
                className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider"
                style={{ borderColor: `${world.accent}30`, color: 'rgba(255,255,255,0.6)' }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        {children}
      </div>
    </section>
  );
}
