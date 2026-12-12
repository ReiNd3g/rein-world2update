import { useCallback, useState } from 'react';
import { ArrowRight, MoveUpRight } from 'lucide-react';
import { worlds } from '@/data/content';
import type { WebProject } from '@/data/webProjectTypes';
import WorldSection from '../WorldSection';
import WebProjectDemos from './WebProjectDemos';
import WebProjectDialog from './WebProjectDialog';
import webProjects from 'virtual:web-projects';

export default function WorldWeb() {
  const [selectedProject, setSelectedProject] = useState<WebProject | null>(null);
  const world = worlds[1];
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <WorldSection world={world} variant="tech">
      <div className="web-showcase-intro">
        <div>
          <span className="web-showcase-kicker"><i /> FOUR INTERACTIVE STUDIES</span>
          <h3>Built to be explored.<br /><span>Not just looked at.</span></h3>
          <p>Interface motion, code made visible, a working sample shop, and a cargo operations desk—each one is a live front-end study, not a stock-photo stand-in.</p>
        </div>
        <div className="web-showcase-index" aria-label="Four interactive project demonstrations"><span>WORLD 02</span><strong>04</strong><span>PROJECTS / INTERACTIONS</span><div><i /></div></div>
      </div>

      <div className="web-project-grid">
        {webProjects.map((project, index) => (
          <article className={`web-project-card web-project-card-${project.demo}`} key={project.slug}>
            <div className="web-project-card-top"><span className="web-project-number">0{index + 1} <i>/ 04</i></span><span className="web-project-category">{project.category}</span><span className="web-project-period">{project.period}</span></div>
            <div className="web-project-preview"><WebProjectDemos demo={project.demo} compact /></div>
            <div className="web-project-copy">
              <div><h4>{project.title}</h4><p>{project.description}</p></div>
              <button type="button" className="web-project-open" onClick={() => setSelectedProject(project)} aria-label={`Open interactive exploration: ${project.title}`}>
                Explore project <ArrowRight size={15} />
              </button>
            </div>
            <div className="web-project-tools">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}<MoveUpRight className="web-project-arrow" size={15} aria-hidden="true" /></div>
          </article>
        ))}
      </div>

      <div className="web-showcase-footnote"><span><i /> INTERACTIVE FRONT-END PROTOTYPES</span><span>All operational data shown is fictional sample content.</span></div>
      <WebProjectDialog project={selectedProject} onClose={closeProject} />
    </WorldSection>
  );
}
