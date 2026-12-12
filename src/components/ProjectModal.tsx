import { useEffect, useState } from 'react';
import { X, ExternalLink, Calendar, Wrench } from 'lucide-react';
import type { Project } from '@/data/content';

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  const [activeSample, setActiveSample] = useState(0);

  useEffect(() => {
    setActiveSample(0);
  }, [project?.id]);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-md" />
      <div
        className="glass-strong relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl sm:flex-row"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'modalIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-20 z-20 rounded-full bg-white/10 p-2 text-white/70 transition-colors hover:bg-white/20 hover:text-white sm:top-4"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {/* Artwork */}
        <div className={`relative flex-shrink-0 overflow-hidden sm:w-1/2 ${project.gallery?.length ? 'flex h-[58vh] max-h-[560px] flex-col sm:h-[78vh]' : 'h-48 sm:h-auto'}`}>
          {project.gallery?.length ? (
            <>
              <div className="flex min-h-0 flex-1 items-center justify-center bg-ink-950/35 p-3 md:p-6">
                <img
                  src={project.gallery[activeSample]}
                  alt={`${project.title} — sample ${activeSample + 1} of ${project.gallery.length}`}
                  className="h-full w-full object-contain"
                  loading="eager"
                />
              </div>
              <div role="group" aria-label="Project samples" className="flex flex-shrink-0 items-center justify-center gap-3 border-t border-white/10 px-3 py-2.5">
                {project.gallery.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveSample(index)}
                    aria-label={`View sample ${index + 1} of ${project.gallery?.length}`}
                    aria-pressed={activeSample === index}
                    className={`group/sample relative h-14 w-14 overflow-hidden rounded-md border-2 transition-all sm:h-16 sm:w-16 md:h-[4.5rem] md:w-[4.5rem] ${activeSample === index ? 'border-accent-amber opacity-100' : 'border-white/15 opacity-55 hover:border-white/50 hover:opacity-90'}`}
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
                    <span className="sr-only">Sample {String(index + 1).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent md:bg-gradient-to-r" />
            </>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col overflow-y-auto p-6 md:p-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-violet">
            {project.category}
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-white">{project.title}</h3>
          <p className="mt-3 font-body text-sm leading-relaxed text-white/60">
            {project.longDescription || project.description}
          </p>

          {project.notes && (
            <p className="mt-3 border-l-2 border-white/10 pl-3 font-body text-xs italic leading-relaxed text-white/40">
              {project.notes}
            </p>
          )}

          {/* Meta */}
          {project.meta && project.meta.length > 0 && (
            <div className="mt-5 grid grid-cols-2 gap-2">
              {project.meta.map((m) => (
                <div key={m.label} className="glass rounded-lg px-3 py-2">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-white/40">
                    {m.label}
                  </p>
                  <p className="mt-0.5 font-body text-xs text-white/80">{m.value}</p>
                </div>
              ))}
            </div>
          )}

          {/* Tools */}
          <div className="mt-5">
            <p className="mb-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-white/40">
              <Wrench size={11} /> Tools
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 px-2.5 py-1 font-body text-[11px] text-white/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 font-mono text-[9px] uppercase tracking-wider text-white/40">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span key={t} className="font-mono text-[10px] text-white/30">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between pt-6">
            <p className="flex items-center gap-1.5 font-mono text-[10px] text-white/40">
              <Calendar size={11} /> {project.date}
            </p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 font-body text-xs text-white transition-colors hover:bg-white/20"
                data-cursor="open"
              >
                View <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
