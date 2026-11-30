import { useState } from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { educationData } from '../../data/resumeData';

export default function EducationSection() {
  const [selectedEduId, setSelectedEduId] = useState(educationData[0].id);

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">05 / Education</span>
          <h2 className="section-title">Academic Foundation</h2>
          <p className="section-subtitle">
            Formal computer science engineering degree paired with strong science academics.
          </p>
        </div>

        <div className="education-grid">
          {educationData.map((edu) => {
            const isSelected = selectedEduId === edu.id;
            return (
              <article
                key={edu.id}
                className={`education-card card ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedEduId(edu.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedEduId(edu.id);
                  }
                }}
              >
                <div className="edu-top">
                  <div className="edu-icon">
                    <GraduationCap size={20} />
                  </div>
                  <span className="badge badge-type">{edu.badge}</span>
                </div>

                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-field">{edu.field}</p>
                <p className="edu-institution">{edu.institution}</p>

                <div className="edu-meta">
                  <span>
                    <Calendar size={14} />
                    {edu.period}
                  </span>
                  <span>
                    <MapPin size={14} />
                    {edu.location}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
