'use client';

import { useState } from 'react';
import { projects } from '../content';
import type { Project } from '../content';
import ProjectCard from './project-card';
type Category = 'All work' | 'Software' | 'Making';
const workCopy = {
  Software: {
    heading: 'Built for real people.',
    subheading: 'Measured by real impact.',
    introduction: [
      'Professional applications and personal tools.',
      'From interface to infrastructure.',
    ],
    note: 'PROFESSIONAL & PERSONAL PROJECTS',
  },
  'All work': {
    heading: 'Thoughtfully Engineered.',
    subheading: 'Personally Made.',
    introduction: ['Explore the things I build.', 'On screen and beyond.'],
    note: 'SOFTWARE & HANDS-ON BUILDS',
  },
  Making: {
    heading: 'Designed digitally.',
    subheading: 'Made tangible.',
    introduction: [
      'From 3D design to animatronics.',
      'Design, fabrication, electronics, and code.',
    ],
    note: 'FROM THE WORKBENCH',
  },
};

export default function WorkSection({
  isActive,
  onSelect,
}: {
  isActive: boolean;
  onSelect: (project: Project) => void;
}) {
  const [filter, setFilter] = useState<Category>('All work');
  const copy = workCopy[filter];
  const visibleProjects = projects.filter(
    (project) => filter === 'All work' || project.category === filter,
  );
  return (
    <section className={`work section page-panel ${isActive ? 'is-active' : ''}`} id="work">
      <div className="section-heading">
        <div>
          <span className="eyebrow section-index">01 / SELECTED WORK</span>
          <h2>
            {copy.heading}
            <br />
            <span className="muted">{copy.subheading}</span>
          </h2>
        </div>
        <p>
          {copy.introduction[0]}
          <br />
          {copy.introduction[1]}
        </p>
      </div>
      <div className="work-toolbar">
        <div className="filters" role="group" aria-label="Filter projects">
          {(['All work', 'Software', 'Making'] as Category[]).map((category) => (
            <button
              key={category}
              aria-pressed={filter === category}
              aria-controls="project-results"
              className={filter === category ? 'active' : ''}
              onClick={() => setFilter(category)}
            >
              {category}
              <span aria-hidden="true">
                {String(
                  projects.filter(
                    (project) => category === 'All work' || project.category === category,
                  ).length,
                ).padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>
        <span className="toolbar-note">{copy.note}</span>
      </div>
      <p className="sr-only" role="status">
        {visibleProjects.length} projects shown{filter === 'All work' ? '' : ` in ${filter}`}.
      </p>
      <div className="project-grid" id="project-results" data-category={filter}>
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelect} />
        ))}
      </div>
      {filter === 'Software' && (
        <div className="work-footnote">
          <span>
            <span className="orange">*</span> ACTUAL PROJECT SCREENSHOTS
          </span>
          <span>BUILT TO SOLVE REAL PROBLEMS.</span>
        </div>
      )}
    </section>
  );
}
