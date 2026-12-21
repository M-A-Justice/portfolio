import Image from 'next/image';
import type { Project } from '../content';
import { ArrowUpRight, Code2, Hammer, Plus } from 'lucide-react';

export default function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  return (
    <article className="project-card">
      <div className={`project-image ${project.className}`}>
        <Image
          fill
          sizes="(max-width: 640px) 88vw, (max-width: 1440px) 43vw, 620px"
          src={project.image}
          alt={project.imageAlt ?? ''}
          loading="lazy"
        />
        <div className="image-top" aria-hidden="true">
          <span>
            {project.category === 'Software' ? <Code2 size={12} /> : <Hammer size={12} />}{' '}
            {project.category.toUpperCase()}
          </span>
          <span>{project.context}</span>
        </div>
        <div className="image-caption">{project.title}</div>
        <span className="project-arrow" aria-hidden="true">
          <ArrowUpRight size={24} />
        </span>
      </div>
      <div className="project-info">
        <span className="project-number">{project.id}</span>
        <div>
          <h3>
            <button
              className="project-open"
              aria-haspopup="dialog"
              onClick={() => onSelect(project)}
            >
              {project.name}
            </button>
          </h3>
          <p>{project.tags.join(' / ')}</p>
        </div>
        <Plus size={16} aria-hidden="true" />
      </div>
    </article>
  );
}
