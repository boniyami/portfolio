import { Database, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, JSX.Element> = {
  backend: <Server size={19} aria-hidden="true" />,
  frontend: <Layout size={19} aria-hidden="true" />,
  databases: <Database size={19} aria-hidden="true" />,
  tools: <Wrench size={19} aria-hidden="true" />,
};

/**
 * Categorized Technical Skills grid structured for fast scanning
 * by technical recruiters, hiring managers, and ATS parsers.
 */
export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 // Capabilities</span>
          <h2 id="skills-heading" className="section-title">
            Technical Skills
          </h2>
          <p className="section-subtitle">
            Core languages, frameworks, database engineering practices, and daily development tooling.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.id} className="card">
              <div className="skill-card-header">
                <div className="skill-icon-wrap">{GROUP_ICONS[group.id]}</div>
                <div>
                  <h3 className="skill-card-title">{group.title}</h3>
                  <p className="skill-card-subtitle">{group.subtitle}</p>
                </div>
              </div>

              <div className="tag-list" aria-label={`${group.title} technologies`}>
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
