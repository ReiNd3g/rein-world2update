import { useInView } from '@/hooks/useScroll';

const steps = [
  { word: 'Explore', color: '#3b82f6' },
  { word: 'Experiment', color: '#06b6d4' },
  { word: 'Create', color: '#a3e635' },
  { word: 'Break things', color: '#f59e0b' },
  { word: 'Learn', color: '#ec4899' },
  { word: 'Create again', color: '#8b5cf6' },
];

export default function About() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section id="about" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />
      <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-accent-violet/5 blur-3xl" />

      <div ref={ref} className="relative z-10 mx-auto max-w-4xl px-6">
        <p
          className="mb-4 font-mono text-[10px] uppercase tracking-[0.5em] text-white/30 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0 }}
        >
          The Person Behind The Experiments
        </p>

        <h2
          className="font-display text-[clamp(2rem,6vw,5rem)] font-extrabold leading-[0.95] transition-all duration-700 delay-100"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)' }}
        >
          I learn by<br />
          <span className="bg-gradient-to-r from-accent-blue via-accent-violet to-accent-magenta bg-clip-text text-transparent">
            making things.
          </span>
        </h2>

        <div className="mt-12 space-y-6">
          <p
            className="max-w-2xl font-body text-base leading-relaxed text-white/60 transition-all duration-700 delay-300"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)' }}
          >
            Many of these projects started simply because I was curious. Some became design
            experiments. Some became technical experiments. Some became visual experiments. Some
            were created just for fun.
          </p>
          <p
            className="max-w-2xl font-body text-base leading-relaxed text-white/60 transition-all duration-700 delay-500"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)' }}
          >
            But together they represent how I learn — a cycle that keeps me coming back to create again.
          </p>
        </div>

        {/* Cycle visualization */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            {steps.map((step, i) => (
              <div key={step.word} className="flex items-center gap-3 md:gap-4">
                <span
                  className="font-display text-lg font-bold md:text-2xl"
                  style={{
                    color: step.color,
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'all 0.5s ease',
                    transitionDelay: `${600 + i * 100}ms`,
                  }}
                >
                  {step.word}
                </span>
                {i < steps.length - 1 && (
                  <span
                    className="text-white/20 transition-opacity duration-500"
                    style={{ opacity: inView ? 1 : 0, transitionDelay: `${700 + i * 100}ms` }}
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Honest note */}
        <div
          className="mt-16 glass rounded-xl p-6 transition-all duration-700 delay-1000"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="font-body text-sm leading-relaxed text-white/50">
            I am still learning, but look how much I enjoy building things. These are creative
            hobbies, experiments, and self-directed projects — not professional claims. The honesty
            is part of the charm.
          </p>
        </div>
      </div>
    </section>
  );
}