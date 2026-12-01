import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Recruiter-friendly Contact section with verified GitHub link,
 * ready-to-configure LinkedIn, Email (with one-click copy), Resume / Print ATS view,
 * and a quick message form.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmitted(true);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">05 // Connect</span>
          <h2 id="contact-heading" className="section-title">
            Contact &amp; Recruiter Links
          </h2>
          <p className="section-subtitle">
            Available for Junior / Entry-Level Full-Stack &amp; Backend Software Engineer roles in Dhaka and remotely worldwide.
          </p>
        </div>

        <div className="contact-grid">
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Direct Channels &amp; Resume</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: 0 }}>
              Reach out via GitHub or connect using the contact slots below. LinkedIn, email, and PDF resume links can
              be customized in <code>src/data/portfolioData.ts</code>.
            </p>

            <div className="contact-links">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <div className="contact-link-left">
                  <Github size={19} aria-hidden="true" />
                  <div>
                    <span className="contact-link-label">GitHub (Verified)</span>
                    <span className="contact-link-value">{PROFILE.githubHandle}</span>
                  </div>
                </div>
                <ExternalLink size={16} aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <div className="contact-link-left">
                  <Linkedin size={19} aria-hidden="true" />
                  <div>
                    <span className="contact-link-label">LinkedIn (Profile Slot)</span>
                    <span className="contact-link-value">linkedin.com/in/boni-yamin-placeholder</span>
                  </div>
                </div>
                <ExternalLink size={16} aria-hidden="true" />
              </a>

              <div className="contact-link-row">
                <a href={`mailto:${PROFILE.email}`} className="contact-link-left" style={{ flex: 1 }}>
                  <Mail size={19} aria-hidden="true" />
                  <div>
                    <span className="contact-link-label">Email (Placeholder Slot)</span>
                    <span className="contact-link-value">{PROFILE.email}</span>
                  </div>
                </a>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-link-row">
                <div className="contact-link-left">
                  <FileText size={19} aria-hidden="true" />
                  <div>
                    <span className="contact-link-label">Resume / CV (Ready Slot)</span>
                    <span className="contact-link-value">Save or print ATS-friendly profile</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                  onClick={() => window.print()}
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>
          </div>

          <div className="card contact-form-card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Send a Quick Note</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
              Hiring for a .NET, Full-Stack, or Backend role? Leave a brief message with role details.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="form-control"
                  placeholder="Recruiter or Hiring Manager Name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Work Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="form-control"
                  placeholder="name@company.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  className="form-control"
                  placeholder="Share role, tech stack, or interview availability..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={15} aria-hidden="true" />
                <span>Prepare Inquiry</span>
              </button>

              {submitted && (
                <div className="form-feedback" role="status">
                  Thanks! Your message preview was captured locally. Connect a backend endpoint or update{' '}
                  <code>PROFILE.email</code> in <code>portfolioData.ts</code> to route live submissions.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
