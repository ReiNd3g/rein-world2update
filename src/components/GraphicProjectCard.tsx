import type { Project } from '@/data/content';

interface Props {
  project: Project;
  featured?: boolean;
  delay?: number;
  visible: boolean;
  onClick: () => void;
}

export default function GraphicProjectCard({ project, featured = false, delay = 0, visible, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-cursor="view"
      data-cursor-label="View"
      className={`graphic-project group ${featured ? 'graphic-project--featured' : ''}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(14px)',
        transitionDelay: `${delay}ms`,
      }}
      aria-label={`Open project: ${project.title}`}
    >
      <span className="graphic-project-art">
        <img src={project.image} alt={`Artwork for ${project.title}`} loading="lazy" />
        <span className="graphic-project-category">{project.category}</span>
      </span>
      <span className="graphic-project-copy">
        <span className="graphic-project-meta">
          <span>{project.category}</span>
          <span>{project.date}</span>
        </span>
        <span className="graphic-project-title">{project.title}</span>
        {featured && <span className="graphic-project-description">{project.description}</span>}
        <span className="graphic-project-footer">
          <span>{featured ? project.tools.join(' · ') : project.tags?.slice(0, 2).join(' · ') || project.tools[0]}</span>
          <span className="graphic-project-arrow" aria-hidden="true">↗</span>
        </span>
      </span>
    </button>
  );
}
