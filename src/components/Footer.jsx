import { ArrowUp, Terminal } from 'lucide-react';
import { personalInfo } from '../data/resumeData';

const QUICK_SECTIONS = [
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="brand">
            <span className="brand-icon">
              <Terminal size={16} />
            </span>
            <span className="brand-text">
              {personalInfo.name} <span className="brand-accent">• {personalInfo.role}</span>
            </span>
          </div>
          <p className="footer-copy">
            Built with React • Empowering developers with Java Full Stack, DSA &amp; Python.
          </p>
        </div>

        <div className="footer-links">
          {QUICK_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className="footer-link-btn"
              onClick={() => scrollTo(sec.id)}
            >
              {sec.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-sm btn-secondary back-to-top-btn"
          onClick={() => scrollTo('hero')}
        >
          <ArrowUp size={15} />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
}
