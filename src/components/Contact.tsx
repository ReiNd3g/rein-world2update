import { ArrowUpRight, Mail, ExternalLink } from 'lucide-react';
import { useInView } from '@/hooks/useScroll';

const opportunities = [
  'Creative collaborations',
  'University opportunities',
  'Internships',
  'Design projects',
  'Technology projects',
  'AI experiments',
  'Freelance opportunities',
  'Interesting conversations',
];

export default function Contact() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-accent-blue/10 via-accent-violet/10 to-accent-magenta/10 blur-3xl" />

      <div ref={ref} className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p
          className="mb-6 font-mono text-[10px] uppercase tracking-[0.5em] text-white/30 transition-all duration-700"
          style={{ opacity: inView ? 1 : 0 }}
        >
          The End Of The Journey
        </p>

        <h2
          className="font-display text-[clamp(2.5rem,8vw,7rem)] font-extrabold leading-[0.9] transition-all duration-700 delay-100"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)' }}
        >
          <span className="block text-white/90">FOUND SOMETHING</span>
          <span className="block text-white/90">INTERESTING?</span>
        </h2>

        <p
          className="mx-auto mt-8 max-w-md font-body text-base leading-relaxed text-white/50 transition-all duration-700 delay-300"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)' }}
        >
          Let’s create something. I’m open to:
        </p>

        {/* Opportunities */}
        <div
          className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-2 transition-all duration-700 delay-500"
          style={{ opacity: inView ? 1 : 0 }}
        >
          {opportunities.map((o, i) => (
            <span
              key={o}
              className="glass rounded-full px-4 py-2 font-body text-xs text-white/60 transition-all duration-500 hover:scale-105 hover:text-white"
              style={{ animation: inView ? `fadeInUp 0.4s ease ${i * 0.05}s both` : undefined }}
            >
              {o}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div
          className="mt-12 flex flex-col items-center justify-center gap-4 transition-all duration-700 delay-700 sm:flex-row"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <a
            href="https://rein-world1.vercel.app/"
            data-cursor="open"
            className="group glass-strong flex items-center gap-2 rounded-full px-6 py-3 font-body text-sm font-medium text-white transition-all duration-300 hover:scale-105"
          >
            <ExternalLink size={16} />
            View My Main Portfolio
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="mailto:reinmckenyuu@gmail.com"
            data-cursor="open"
            className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 font-body text-sm font-medium text-ink-950 transition-all duration-300 hover:scale-105"
          >
            <Mail size={16} />
            Get In Touch
          </a>
          <a
            href="https://www.facebook.com/rein.schli3ffen"
            data-cursor="open"
            className="group flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-body text-sm font-medium text-white/80 transition-all duration-300 hover:scale-105 hover:text-white"
          >
            Connect With Me
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
