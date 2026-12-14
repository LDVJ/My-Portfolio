import { useState } from 'react';
import { Calendar, CheckCircle2, ExternalLink, FileCode2, Github, Server } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const LINK_ICONS = {
  github: Github,
  external: ExternalLink,
  docs: FileCode2,
};

function ProjectCard({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image) && !imgFailed;

  return (
    <article className="project-card-v2">
      <div
        className={`project-card-v2-image${
          showImage && project.imageBg === 'light' ? ' project-card-v2-image--light' : ''
        }`}
      >
        {showImage ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="project-image-placeholder">
            <Server size={32} strokeWidth={1.5} className="placeholder-icon" aria-hidden="true" />
            <span className="placeholder-badge">{project.badge}</span>
          </div>
        )}
      </div>

      <div className="project-card-v2-body">
        <div className="project-card-v2-header">
          <h3>{project.title}</h3>
          <span className="project-period">
            <Calendar size={12} aria-hidden="true" />
            {project.period}
          </span>
        </div>

        <p className="project-card-v2-desc">{project.description}</p>

        <ul className="project-card-v2-highlights">
          {project.highlights.map((point) => (
            <li key={point}>
              <CheckCircle2 size={13} className="bullet-icon" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <p className="project-card-v2-tech">{project.tech.join(' · ')}</p>

        <div className="project-card-v2-actions">
          {project.links.map((link) => {
            const LinkIcon = LINK_ICONS[link.icon] || ExternalLink;
            return (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-v2-btn"
              >
                <LinkIcon size={14} aria-hidden="true" />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section placeholder-section">
      <div className="section-inner section-inner--wide">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
