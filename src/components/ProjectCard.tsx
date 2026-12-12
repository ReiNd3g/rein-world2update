import { useRef, useState } from 'react';
import type { Project, World } from '@/data/content';
import { useReducedMotion } from '@/hooks/useScroll';

interface Props {
  project: Project;
  world: World;
  onClick: () => void;
  variant?: 'default' | 'fashion' | 'music' | 'video';
}

export default function ProjectCard({ project, world, onClick, variant = 'default' }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduced || variant === 'music') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 8 });
  };

  const reset = () => setTilt({ x: 0, y: 0 });

  return (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      data-cursor="view"
      data-cursor-label="View"
      className="group relative block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-amber focus-visible:ring-offset-4 focus-visible:ring-offset-ink-950"
      style={{ perspective: '1000px' }}
    >
      <div
        className="relative overflow-hidden rounded-xl transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />

          {/* Accent glow on hover */}
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-30"
            style={{ background: `radial-gradient(ellipse at center, ${world.accent}, transparent 70%)` }}
          />

          {/* Category tag */}
          <div className="absolute left-3 top-3">
            <span
              className="rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider backdrop-blur-md"
              style={{
                background: world.accentSoft,
                color: world.accent,
                border: `1px solid ${world.accent}30`,
              }}
            >
              {project.category}
            </span>
          </div>

          {/* Meta badge for fashion */}
          {variant === 'fashion' && project.meta && (
            <div className="absolute right-3 top-3">
              <span className="rounded-full bg-ink-950/60 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-white/50 backdrop-blur-md">
                AI-assisted
              </span>
            </div>
          )}

          {/* Info overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="font-display text-base font-bold text-white">{project.title}</h3>
            <p className="mt-1 font-body text-xs leading-relaxed text-white/60 opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              {project.description}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="font-mono text-[10px] text-white/40">{project.date}</span>
              <span className="h-1 w-1 rounded-full bg-white/20" />
              <span className="font-mono text-[10px] text-white/40">{project.tools[0]}</span>
            </div>
          </div>

          {/* View indicator */}
          <div
            className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full opacity-0 transition-all duration-500 group-hover:opacity-100"
            style={{ background: world.accent }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </button>
  );
}
