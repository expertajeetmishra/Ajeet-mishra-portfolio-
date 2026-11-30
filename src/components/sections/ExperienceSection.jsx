import { useState } from 'react';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { experienceData } from '../../data/resumeData';

const FILTERS = ['All', 'Full-Time', 'Freelancer'];

export default function ExperienceSection() {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(experienceData[0].id);

  const filteredRoles =
    filter === 'All'
      ? experienceData
      : experienceData.filter((item) => item.employmentType === filter);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-eyebrow">02 / Employment History</span>
            <h2 className="section-title">Training &amp; Engineering Journey</h2>
            <p className="section-subtitle">
              Filter by engagement type or expand any role to inspect curriculum scope and impact.
            </p>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter experience by type">
            {FILTERS.map((type) => {
              const count =
                type === 'All'
                  ? experienceData.length
                  : experienceData.filter((e) => e.employmentType === type).length;
              return (
                <button
                  key={type}
                  type="button"
                  className={`filter-pill ${filter === type ? 'active' : ''}`}
                  onClick={() => {
                    setFilter(type);
                    const nextList =
                      type === 'All'
                        ? experienceData
                        : experienceData.filter((e) => e.employmentType === type);
                    if (nextList.length > 0 && !nextList.some((r) => r.id === expandedId)) {
                      setExpandedId(nextList[0].id);
                    }
                  }}
                >
                  {type} <span className="pill-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="timeline">
          {filteredRoles.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                className={`timeline-item ${isExpanded ? 'expanded' : ''} ${
                  item.current ? 'is-current' : ''
                }`}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <Briefcase size={15} />
                </div>

                <div className="timeline-card card">
                  <div
                    className="timeline-card-header"
                    onClick={() => toggleExpand(item.id)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExpand(item.id);
                      }
                    }}
                  >
                    <div className="timeline-title-group">
                      <div className="timeline-badges">
                        {item.current && <span className="badge badge-live">Current Role</span>}
                        <span className="badge badge-type">{item.employmentType}</span>
                        <span className="badge badge-focus">{item.focus}</span>
                      </div>
                      <h3 className="timeline-role">
                        {item.role} <span className="timeline-at">— {item.company}</span>
                      </h3>
                      <div className="timeline-meta">
                        <span>
                          <Calendar size={14} />
                          {item.period}
                        </span>
                        <span>
                          <MapPin size={14} />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="expand-toggle-btn"
                      aria-label={isExpanded ? 'Collapse role details' : 'Expand role details'}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(item.id);
                      }}
                    >
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                  </div>

                  <p className="timeline-summary">{item.summary}</p>

                  <div className="tech-tag-row">
                    {item.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {isExpanded && (
                    <div className="timeline-details">
                      <h4 className="details-heading">Key Responsibilities &amp; Deliverables</h4>
                      <ul className="details-list">
                        {item.responsibilities.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
