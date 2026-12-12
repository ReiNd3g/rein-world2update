import { useState } from 'react';
import { worlds, projects, type Project } from '@/data/content';
import WorldSection from '../WorldSection';
import GraphicProjectCard from '../GraphicProjectCard';
import ProjectModal from '../ProjectModal';
import { useInView, useReducedMotion } from '@/hooks/useScroll';

export default function WorldGraphic() {
  const [selected, setSelected] = useState<Project | null>(null);
  const { ref: stageRef, inView } = useInView<HTMLDivElement>({ threshold: 0.12 });
  const reduced = useReducedMotion();
  const world = worlds[0];
  const items = projects.filter((project) => project.worldId === 'graphic');
  const featured = items[0];
  const remaining = items.slice(1);
  const visible = inView || reduced;

  return (
    <WorldSection world={world} variant="default">
      <div ref={stageRef} className="graphic-showcase">
        <div className="graphic-showcase-heading">
          <div>
            <p className="graphic-showcase-kicker">Selected work</p>
            <h3>
              Ideas made <span className="graphic-showcase-accent" style={{ color: world.accent }}>visible.</span>
            </h3>
          </div>
          <p className="graphic-showcase-note">A curated collection of posters, visual systems, and editorial studies.</p>
        </div>

        {featured && (
          <>
            <p className="graphic-showcase-label"><span>Featured project</span><span>{featured.date}</span></p>
            <GraphicProjectCard
              project={featured}
              featured
              visible={visible}
              delay={80}
              onClick={() => setSelected(featured)}
            />
          </>
        )}

        <div className="graphic-work-heading">
          <h4>More selected work</h4>
          <span>{String(remaining.length).padStart(2, '0')} projects</span>
        </div>
        <div className="graphic-work-grid">
          {remaining.map((project, index) => (
            <GraphicProjectCard
              key={project.id}
              project={project}
              visible={visible}
              delay={120 + index * 65}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </WorldSection>
  );
}
