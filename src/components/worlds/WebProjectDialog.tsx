import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, X } from 'lucide-react';
import type { WebProject } from '@/data/webProjectTypes';
import WebProjectDemos from './WebProjectDemos';

interface Props {
  project: WebProject | null;
  onClose: () => void;
}

export default function WebProjectDialog({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);

  const projectSlug = project?.slug;

  useEffect(() => {
    if (!projectSlug) return;
    const previousOverflow = document.body.style.overflow;
    const appRoot = document.getElementById('root');
    const wasInert = appRoot?.inert ?? false;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    if (appRoot) appRoot.inert = true;
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (appRoot) appRoot.inert = wasInert;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [projectSlug, onClose]);

  if (!project) return null;

  return createPortal(
    <div className="web-dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        className="web-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="web-dialog-title"
        tabIndex={-1}
      >
        <header className="web-dialog-header">
          <div><span>WORLD 02 / PROJECT EXPLORATION</span><span>{project.period}</span></div>
          <button type="button" className="web-dialog-close" onClick={onClose} aria-label="Close project exploration"><X size={18} /></button>
        </header>
        <div className="web-dialog-layout">
          <div className="web-dialog-visual"><WebProjectDemos demo={project.demo} /></div>
          <aside className="web-dialog-copy">
            <span className="web-dialog-category">{project.category}</span>
            <h2 id="web-dialog-title">{project.title}</h2>
            <p className="web-dialog-summary">{project.description}</p>
            <p className="web-dialog-body">{project.body}</p>
            <div className="web-dialog-tools"><span>TOOLS & METHODS</span><div>{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
            <div className="web-dialog-tags"><span>FOCUS</span><div>{project.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div></div>
            <a className="web-dialog-back" href="#world-web" onClick={(event) => { event.preventDefault(); onClose(); }}>Back to World 02 <ArrowUpRight size={14} /></a>
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  );
}
