import { PROFILE } from '../data/portfolioData';

/**
 * Minimal semantic footer with location and quick anchor links.
 */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p style={{ marginBottom: 0 }}>
          &copy; {new Date().getFullYear()} {PROFILE.name} · Dhaka, Bangladesh
        </p>

        <div className="footer-links">
          <a href="#overview">Back to top</a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
