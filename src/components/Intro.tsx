import { useInView } from '@/hooks/useScroll';

const lines = [
  { text: 'I don’t limit creativity', emphasis: false },
  { text: 'to one medium.', emphasis: false },
  { text: '', emphasis: false },
  { text: 'Sometimes I design.', emphasis: false },
  { text: 'Sometimes I code.', emphasis: false },
  { text: 'Sometimes I experiment with AI.', emphasis: false },
  { text: 'Sometimes I create visuals.', emphasis: false },
  { text: 'Sometimes I write lyrics.', emphasis: false },
  { text: 'Sometimes I edit videos.', emphasis: false },
  { text: '', emphasis: false },
  { text: 'Sometimes I simply build something', emphasis: false },
  { text: 'because I wondered:', emphasis: false },
  { text: '', emphasis: false },
  { text: '“What if I tried this?”', emphasis: true },
];

export default function Intro() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="intro" className="relative min-h-screen overflow-hidden py-32">
      {/* Subtle gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-violet/5 blur-3xl" />

      <div ref={ref} className="relative z-10 mx-auto max-w-4xl px-6">
        <p className="mb-12 font-mono text-[10px] uppercase tracking-[0.5em] text-white/30">
          The Philosophy
        </p>
        <div className="space-y-1">
          {lines.map((line, i) => (
            <div
              key={i}
              className="overflow-hidden"
            >
              <p
                className={`font-display leading-[1.15] transition-all duration-700 ease-out ${
                  line.emphasis
                    ? 'text-[clamp(1.5rem,5vw,3.5rem)] font-extrabold'
                    : line.text === ''
                    ? 'h-6'
                    : 'text-[clamp(1.25rem,3.5vw,2.5rem)] font-semibold tracking-tight'
                }`}
                style={{
                  transform: inView ? 'translateY(0)' : 'translateY(100%)',
                  opacity: inView ? 1 : 0,
                  transitionDelay: `${i * 80}ms`,
                  color: line.emphasis ? '#a3e635' : 'rgba(255,255,255,0.85)',
                }}
              >
                {line.text || '\u00A0'}
              </p>
            </div>
          ))}
        </div>

        <div
          className="mt-16 max-w-md border-l-2 border-white/10 pl-6 transition-all delay-700 duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateX(0)' : 'translateX(-20px)',
          }}
        >
          <p className="font-body text-sm leading-relaxed text-white/50">
            This isn’t everything I do. This is everything I like to explore —
            a digital playground of curiosity, creativity, and experimentation.
          </p>
        </div>
      </div>
    </section>
  );
}
