import { useState } from 'react';
import { worlds } from '@/data/content';
import videoProjects from 'virtual:video-projects';
import WorldSection from '../WorldSection';

const videoFormats = [
  { number: '01', label: 'Lyric MVs', detail: 'Original songs, brought to screen' },
  { number: '02', label: 'Anime subtitling', detail: 'Movies and series, timed with care' },
  { number: '03', label: 'Opening / ending', detail: 'Song sequences and title moments' },
  { number: '04', label: 'AI video', detail: 'Generated visuals with captions' },
];

const toolchain = [
  { name: 'Aegisub', role: 'Timing · styling · karaoke' },
  { name: 'CapCut', role: 'Editing · captions · pacing' },
  { name: 'Konayuki Plus', role: 'Encoding · subtitle workflows' },
  { name: 'HandBrake', role: 'Compression · format conversion' },
  { name: 'Avidemux', role: 'Trimming · stream handling' },
];

export default function WorldVideo() {
  const world = worlds[5];
  const projects = videoProjects.slice().sort((first, second) => first.order - second.order);
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? '');
  const activeProject = projects.find((project) => project.slug === activeSlug) ?? projects[0];

  return (
    <WorldSection world={world} variant="cinema">
      <div className="video-lab" style={{ '--video-accent': world.accent } as React.CSSProperties}>
        <div className="video-lab-intro">
          <div className="video-lab-heading">
            <span className="video-lab-kicker">Independent edit suite / 06</span>
            <h3>Every frame has <span>a purpose.</span></h3>
          </div>
          <p className="video-lab-lede">
            From lyric MVs and anime subtitles to opening songs and AI-generated video, I work across timing, captions, editing, and the finishing encode.
          </p>
        </div>

        <div className="video-format-grid" aria-label="Video Lab formats">
          {videoFormats.map((format) => (
            <div className="video-format" key={format.number}>
              <span className="video-format-number">{format.number}</span>
              <div>
                <h4>{format.label}</h4>
                <p>{format.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="video-sample-heading">
          <div>
            <span>Selected work / {String(projects.length).padStart(2, '0')} {projects.length === 1 ? 'sample' : 'samples'}</span>
            <h4>From the timeline</h4>
          </div>
          <p>Video samples are added as they are ready to share.</p>
        </div>

        {activeProject ? (
          <article className="video-feature">
            <div className="video-feature-player">
              {activeProject.sourceType === 'youtube' && activeProject.youtubeId ? (
                <iframe
                  key={activeProject.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${activeProject.youtubeId}`}
                  title={activeProject.title}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : activeProject.videoUrl ? (
                <video
                  key={activeProject.videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`Video sample: ${activeProject.title}`}
                >
                  <source src={activeProject.videoUrl} type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
              ) : null}
            </div>
            <div className="video-feature-copy">
              <div className="video-feature-meta">
                <span>{activeProject.category}</span>
                <span>Sample {String(activeProject.order).padStart(2, '0')}</span>
              </div>
              <h5>{activeProject.title}</h5>
              <p>{activeProject.description}</p>
              {activeProject.format && <span className="video-feature-format">{activeProject.format}</span>}
              {activeProject.sourceType === 'youtube' && activeProject.youtubeId ? (
                <a
                  className="video-watch-link"
                  href={`https://www.youtube.com/watch?v=${activeProject.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Watch on YouTube <span aria-hidden="true">↗</span>
                </a>
              ) : activeProject.videoUrl ? (
                <a className="video-watch-link" href={activeProject.videoUrl} target="_blank" rel="noreferrer">
                  Open MP4 in new tab <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>
          </article>
        ) : (
          <div className="video-empty-state">Publish a video sample to start the reel.</div>
        )}

        {projects.length > 1 && (
          <div className="video-sample-list" aria-label="More video samples">
            {projects.map((project) => (
              <button
                type="button"
                key={project.slug}
                className={`video-sample-button ${project.slug === activeProject?.slug ? 'is-active' : ''}`}
                onClick={() => setActiveSlug(project.slug)}
                aria-pressed={project.slug === activeProject?.slug}
              >
                <span>{String(project.order).padStart(2, '0')}</span>
                <span><strong>{project.title}</strong><small>{project.category}</small></span>
                <span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        )}

        <div className="video-toolchain">
          <div className="video-toolchain-heading">
            <span>Workflow / tools</span>
            <h4>Fine-tuned from first pass to final encode.</h4>
          </div>
          <div className="video-toolchain-list">
            {toolchain.map((tool) => (
              <div className="video-tool" key={tool.name}>
                <strong>{tool.name}</strong>
                <span>{tool.role}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="video-lab-note">
          Subtitle and video examples are personal creative work. Source material remains credited to its respective owners.
        </p>
      </div>
    </WorldSection>
  );
}
