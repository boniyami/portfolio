import { useMemo, useState } from 'react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

type TimelineFilter = 'all' | 'experience' | 'education-training';

/**
 * Experience, Internships, Education & Technical Training timeline
 * with optional view filtering for recruiters.
 */
export function Experience() {
  const [filter, setFilter] = useState<TimelineFilter>('all');

  const items = useMemo(() => {
    if (filter === 'all') return EXPERIENCE_TIMELINE;
    if (filter === 'experience') {
      return EXPERIENCE_TIMELINE.filter((item) => item.type === 'experience');
    }
    return EXPERIENCE_TIMELINE.filter(
      (item) => item.type === 'education' || item.type === 'training'
    );
  }, [filter]);

  const formatTypeLabel = (type: 'experience' | 'education' | 'training') => {
    if (type === 'experience') return 'Experience';
    if (type === 'education') return 'Education';
    return 'Training';
  };

  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 // Track Record</span>
          <h2 id="experience-heading" className="section-title">
            Experience, Education &amp; Training
          </h2>
          <p className="section-subtitle">
            Internships, industry associations, IsDB-BISEW specialization, Itransition .NET qualification, and academic foundation.
          </p>
        </div>

        <div className="timeline-tabs" role="tablist" aria-label="Filter timeline entries">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            className={`filter-btn ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Milestones ({EXPERIENCE_TIMELINE.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'experience'}
            className={`filter-btn ${filter === 'experience' ? 'is-active' : ''}`}
            onClick={() => setFilter('experience')}
          >
            Experience &amp; Internships
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'education-training'}
            className={`filter-btn ${filter === 'education-training' ? 'is-active' : ''}`}
            onClick={() => setFilter('education-training')}
          >
            Education &amp; Training
          </button>
        </div>

        <div className="timeline-list">
          {items.map((item) => (
            <article key={item.id} className="timeline-card">
              <div className="timeline-card-top">
                <div>
                  <h3 className="timeline-role">
                    <span className="badge-type">{formatTypeLabel(item.type)}</span>
                    {item.role}
                  </h3>
                  <div className="timeline-org">{item.organization}</div>
                </div>

                <div className="timeline-meta">
                  {item.badge && <span className="badge-upcoming">{item.badge}</span>}
                  <span>{item.period}</span>
                  <span>{item.locationOrMode}</span>
                </div>
              </div>

              <ul className="timeline-highlights">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
