import { ArrowRight, ExternalLink, Github, Globe, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Hero / Overview section highlighting identity, core positioning,
 * target roles, and an ATS-friendly engineering snapshot card.
 */
export function Hero() {
  return (
    <section id="overview" className="section section--hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            {PROFILE.name}
          </h1>
          <p className="hero-role">{PROFILE.headline}</p>
          <p className="hero-summary">{PROFILE.positioning}</p>

          <div className="hero-meta-row">
            <span className="meta-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="meta-item">
              <Globe size={16} aria-hidden="true" />
              <span>Dhaka &amp; Remote International</span>
            </span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact &amp; Resume
            </a>
          </div>
        </div>

        <aside className="snapshot-card" aria-label="Recruiter quick summary">
          <div className="snapshot-header">
            <span>engineer_profile.json</span>
            <span>ATS Ready</span>
          </div>
          <ul className="snapshot-list">
            <li className="snapshot-item">
              <span className="snapshot-label">Primary Stack</span>
              <span className="snapshot-value">C#, ASP.NET Core Web API, SQL Server, React, Angular</span>
            </li>
            <li className="snapshot-item">
              <span className="snapshot-label">Secondary Stack</span>
              <span className="snapshot-value">Node.js, Express.js, MongoDB, .NET MAUI, TypeScript</span>
            </li>
            <li className="snapshot-item">
              <span className="snapshot-label">Education</span>
              <span className="snapshot-value">B.Sc. in Mathematics (Completed Sep 2026)</span>
            </li>
            <li className="snapshot-item">
              <span className="snapshot-label">Professional Training</span>
              <span className="snapshot-value">
                IsDB-BISEW 13-Module IT Scholarship &amp; Itransition .NET Track (Starts Dec 11, 2026)
              </span>
            </li>
            <li className="snapshot-item">
              <span className="snapshot-label">Recent Internships</span>
              <span className="snapshot-value">Datheon (Full-Stack) &amp; SoftGrowTech (Remote Backend)</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
