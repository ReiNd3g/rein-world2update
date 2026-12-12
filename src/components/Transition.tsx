import { useInView } from '@/hooks/useScroll';

interface Props {
  text: string;
  accent?: string;
}

export default function Transition({ text, accent = '#8b5cf6' }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });

  return (
    <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950 py-20">
      <div
        className="absolute inset-0 opacity-20 transition-opacity duration-1000"
        style={{ background: `radial-gradient(ellipse at center, ${accent}, transparent 60%)` }}
      />
      <div ref={ref} className="relative z-10 px-6 text-center">
        <div className="overflow-hidden">
          <p
            className="font-display text-[clamp(1.5rem,5vw,4rem)] font-bold leading-tight transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(100%)',
              color: 'rgba(255,255,255,0.9)',
            }}
          >
            {text}
          </p>
        </div>
        <div
          className="mx-auto mt-6 h-px transition-all duration-1000 delay-300"
          style={{
            width: inView ? '60px' : '0px',
            background: accent,
          }}
        />
      </div>
    </section>
  );
}