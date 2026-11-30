import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
  FileText,
  MapPin,
  Sparkles,
  Code2,
  Users,
  Layers,
} from 'lucide-react';
import { personalInfo } from '../../data/resumeData';

const TERMINAL_TABS = [
  {
    id: 'profile',
    label: 'Trainer.java',
    lines: [
      { key: 'name', value: `"${personalInfo.name}"` },
      { key: 'role', value: `"${personalInfo.role}"` },
      { key: 'experience', value: `"${personalInfo.experienceYears} years"` },
      { key: 'currentOrg', value: '"ITVedanth (Lucknow, UP)"' },
      { key: 'location', value: `"${personalInfo.address}"` },
    ],
  },
  {
    id: 'stack',
    label: 'TechStack.json',
    lines: [
      { key: 'backend', value: '["Core Java", "Spring Boot", "Hibernate"]' },
      { key: 'frontend', value: '["HTML", "CSS", "JavaScript", "React"]' },
      { key: 'database', value: '["SQL", "MySQL", "DBMS"]' },
      { key: 'problemSolving', value: '["Java DSA", "Python", "Algorithms"]' },
      { key: 'analytics', value: '["Data Analytics", "Power BI", "Excel"]' },
    ],
  },
  {
    id: 'delivery',
    label: 'Mentorship.md',
    lines: [
      { key: 'modes', value: '"Offline Classrooms & Live Online Batches"' },
      { key: 'methods', value: '["Live Coding", "Debugging", "Case Studies"]' },
      { key: 'outcomes', value: '["Real-World Projects", "Mock Interviews"]' },
      { key: 'focus', value: '"Industry Readiness & Student Employability"' },
    ],
  },
];

export default function HeroSection({ onOpenResume, onNotify }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('profile');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const currentTab = TERMINAL_TABS.find((t) => t.id === activeTab) || TERMINAL_TABS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      onNotify?.('Email copied to clipboard!');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify?.(personalInfo.email);
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-glow hero-glow-2" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Associate Trainer @ ITVedanth • Available for Mentoring</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <div className="hero-role-rotator" aria-live="polite">
            <span className="role-prefix">&gt;_</span>
            <span key={roleIndex} className="role-value">
              {personalInfo.rotatingRoles[roleIndex]}
            </span>
          </div>

          <p className="hero-tagline">{personalInfo.tagline}</p>

          <div className="hero-meta-row">
            <span className="meta-pill">
              <MapPin size={14} />
              {personalInfo.address}
            </span>
            <button
              type="button"
              className="meta-pill meta-pill-action"
              onClick={handleCopyEmail}
              title="Click to copy email"
            >
              {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
              <span>{personalInfo.email}</span>
            </button>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="meta-pill meta-pill-action"
            >
              <span>LinkedIn</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollTo('experience')}
            >
              <span>Explore Experience</span>
              <ArrowRight size={16} />
            </button>

            <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
              <FileText size={16} />
              <span>Interactive Resume</span>
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => scrollTo('contact')}
            >
              <span>Get in Touch</span>
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-icon">
                <Users size={18} />
              </div>
              <div>
                <div className="stat-number">{personalInfo.experienceYears}</div>
                <div className="stat-label">Years Training</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Layers size={18} />
              </div>
              <div>
                <div className="stat-number">{personalInfo.rolesCount}</div>
                <div className="stat-label">Organizations</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Code2 size={18} />
              </div>
              <div>
                <div className="stat-number">{personalInfo.coreStacksCount}</div>
                <div className="stat-label">Core Technologies</div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-terminal-card" aria-label="Interactive trainer code card">
          <div className="terminal-header">
            <div className="terminal-dots" aria-hidden="true">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <div className="terminal-tabs" role="tablist">
              {TERMINAL_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`terminal-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="terminal-body" role="tabpanel">
            <div className="code-line comment">
              <span className="line-num">01</span>
              <span>// Click tabs above to inspect trainer specs</span>
            </div>
            <div className="code-line">
              <span className="line-num">02</span>
              <span>
                <span className="kw">const</span>{' '}
                <span className="var-name">{currentTab.id}</span> = {'{'}
              </span>
            </div>
            {currentTab.lines.map((item, idx) => (
              <div className="code-line" key={item.key}>
                <span className="line-num">{String(idx + 3).padStart(2, '0')}</span>
                <span className="indent">
                  <span className="prop">{item.key}</span>:{' '}
                  <span className="val">{item.value}</span>,
                </span>
              </div>
            ))}
            <div className="code-line">
              <span className="line-num">
                {String(currentTab.lines.length + 3).padStart(2, '0')}
              </span>
              <span>{'}'};</span>
            </div>
          </div>

          <div className="terminal-footer">
            <span className="status-indicator">
              <span className="pulse-dot" />
              Ready for Full-Stack &amp; DSA Training
            </span>
            <button
              type="button"
              className="terminal-jump-btn"
              onClick={() => scrollTo('projects')}
            >
              Inspect Featured Project →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
