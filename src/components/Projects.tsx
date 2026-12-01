import { useMemo, useState } from 'react';
import { ExternalLink, Eye, FolderGit2 } from 'lucide-react';
import { CATEGORY_FILTERS, PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Filterable engineering projects showcase with category tabs
 * and a modal trigger for deep-dive architecture highlights.
 */
export function Projects({ onSelectProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 // Selected Work</span>
          <h2 id="projects-heading" className="section-title">
            Projects &amp; Systems Built
          </h2>
          <p className="section-subtitle">
            Filter by engineering domain or open any project for architecture highlights and technical details.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {CATEGORY_FILTERS.map((category) => {
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((item) => item.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div>
                <div className="project-top">
                  <span className="project-category-badge">{project.category}</span>
                  <span className="project-timeline">{project.timeline}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-repo">
                  <FolderGit2
                    size={13}
                    aria-hidden="true"
                    style={{ verticalAlign: 'middle', marginRight: '6px' }}
                  />
                  {project.repoLabel}
                </p>

                <p className="project-summary">{project.summary}</p>

                <ul className="project-highlights-preview">
                  {project.architectureHighlights.slice(0, 2).map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <div className="tag-list" aria-label="Technologies used">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag tag--mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-footer">
                <button
                  type="button"
                  className="project-action-link"
                  onClick={() => onSelectProject(project)}
                >
                  <Eye size={15} aria-hidden="true" />
                  <span>Architecture Details</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action-link"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <span>GitHub</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
