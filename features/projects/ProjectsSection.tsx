'use client';
import { useState } from 'react';
import { filterProjects } from './selectors';
import { projects } from './data';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectDialog } from './ProjectDialog';
import type { Project, ProjectFilter } from './types';
const filters: readonly { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'platforms', label: 'Platforms' },
];
export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = filterProjects(projects, filter);
  return (
    <section className="work-section" id="work">
      <div className="shell">
        <div className="section-heading reveal">
          <div>
            <span className="small-label">
              A FEW THINGS I’VE HELPED BRING TO LIFE
            </span>
            <h2>
              Selected <em>works.</em>
              <sup>{String(projects.length).padStart(2, '0')}</sup>
            </h2>
          </div>
          <p>
            Different worlds.
            <br />
            The same attention to detail.
          </p>
        </div>
        <div
          className="work-filter reveal"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((item) => (
            <button
              key={item.id}
              className={filter === item.id ? 'active' : ''}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
          <span className="work-count" aria-live="polite">
            {visible.length} projects
          </span>
        </div>
        <div className={'gallery' + (filter === 'all' ? '' : ' filtered')}>
          {visible.map((project) => (
            <article
              key={project.id}
              className={project.className + ' visible'}
            >
              <ProjectArtwork
                id={project.id}
                onOpen={() => setSelected(project)}
              />
              <div className="project-info">
                <div>
                  <span className="project-type">{project.category}</span>
                  <h3>{project.headline}</h3>
                </div>
                <div>
                  <p>{project.summary}</p>
                  <span className="project-stack">{project.stack}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="gallery-note">
          Cezma and YouLearnt feature real website screenshots. One ASTC screens
          use fictional demo data. Other visuals are original interface studies.
        </p>
      </div>
      {selected && (
        <ProjectDialog
          key={selected.id}
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
