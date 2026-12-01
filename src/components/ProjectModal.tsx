import { useEffect } from 'react';
import { ExternalLink, FolderGit2, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible detail modal displaying full engineering highlights,
 * repository labels, role context, and complete technology stack.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span className="project-category-badge">{project.category}</span>
              <span className="project-timeline">{project.timeline}</span>
            </div>
            <h3 id="modal-project-title" className="project-title" style={{ fontSize: '1.35rem' }}>
              {project.title}
            </h3>
            <p className="project-repo" style={{ marginBottom: 0 }}>
              <FolderGit2
                size={13}
                aria-hidden="true"
                style={{ verticalAlign: 'middle', marginRight: '6px' }}
              />
              {project.repoLabel} · {project.role}
            </p>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>{project.summary}</p>

        <h4 className="modal-section-title">Key Engineering &amp; Architecture Highlights</h4>
        <ul className="modal-list">
          {project.architectureHighlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <h4 className="modal-section-title">Technology Stack</h4>
        <div className="tag-list" style={{ marginBottom: '22px' }}>
          {project.techStack.map((tech) => (
            <span key={tech} className="tag tag--mono">
              {tech}
            </span>
          ))}
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>View on GitHub</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
