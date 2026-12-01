import { BookOpen, Calculator, Layers } from 'lucide-react';

/**
 * About & Background section connecting Boni Yamin's B.Sc. in Mathematics
 * and high school teaching experience to structured software engineering.
 */
export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 // Background</span>
          <h2 id="about-heading" className="section-title">
            About &amp; Engineering Mindset
          </h2>
          <p className="section-subtitle">
            Bridging formal mathematical reasoning, clear communication, and practical full-stack execution.
          </p>
        </div>

        <div className="about-grid">
          <div className="card about-prose">
            <p>
              I am a Junior Full-Stack &amp; Backend Software Engineer based in Dhaka, Bangladesh, focused on building
              reliable APIs, normalized relational databases, and clean web applications. With a{' '}
              <strong>B.Sc. in Mathematics</strong> (completed by September 2026) and intensive training through the{' '}
              <strong>8.5-month, 13-module IsDB-BISEW IT Scholarship Programme</strong>, I approach software problems
              methodically—from schema modeling and security flows to responsive client interfaces.
            </p>
            <p>
              Prior to transitioning into software engineering, I served as an{' '}
              <strong>Assistant Teacher of Mathematics</strong> at a high school. Explaining multi-step proofs and
              problem-solving strategies in the classroom sharpened my ability to break down complexity, document logic
              clearly, and collaborate patiently with teammates and stakeholders.
            </p>
            <p>
              Across internships at <strong>SoftGrowTech</strong> (Remote Backend) and <strong>Datheon</strong>{' '}
              (Full-Stack), association with <strong>Star Computer Systems Limited</strong>, and qualifying at{' '}
              <strong>75% (46.36 / 62.00)</strong> for the upcoming <strong>Itransition .NET Intern Developer</strong>{' '}
              program, I continue sharpening production .NET, SQL Server, React, and Angular engineering practices.
            </p>
          </div>

          <div className="pillars-list">
            <article className="pillar-card">
              <h3 className="pillar-title">
                <Calculator size={18} aria-hidden="true" />
                <span>Mathematical Precision</span>
              </h3>
              <p className="pillar-text">
                B.Sc. in Mathematics background applied directly to relational normalization, T-SQL transactions, edge-case
                validation, and deterministic API state handling.
              </p>
            </article>

            <article className="pillar-card">
              <h3 className="pillar-title">
                <Layers size={18} aria-hidden="true" />
                <span>Security &amp; Architecture First</span>
              </h3>
              <p className="pillar-text">
                Hands-on implementation of JWT authentication with refresh token rotation, Role-Based Access Control
                (RBAC), audit logging, and decoupled API + SPA clients.
              </p>
            </article>

            <article className="pillar-card">
              <h3 className="pillar-title">
                <BookOpen size={18} aria-hidden="true" />
                <span>Educator Communication Clarity</span>
              </h3>
              <p className="pillar-text">
                High school teaching experience translates into readable code, clear Swagger/OpenAPI contracts, and
                constructive team communication in remote and Dhaka-based teams.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
