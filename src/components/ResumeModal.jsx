import { X, Printer } from 'lucide-react';
import {
  personalInfo,
  summaryData,
  experienceData,
  educationData,
  skillsData,
  certificationsData,
  projectsData,
  hobbiesData,
} from '../data/resumeData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const project = projectsData[0];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Printable Resume Preview"
      onClick={onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-toolbar no-print">
          <span className="modal-toolbar-title">Interactive Resume Preview</span>
          <div className="modal-toolbar-actions">
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => window.print()}
            >
              <Printer size={15} />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              className="btn-icon"
              onClick={onClose}
              aria-label="Close resume modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-paper">
          <header className="resume-header">
            <div>
              <h1>{personalInfo.name}</h1>
              <p className="resume-role">{personalInfo.role}</p>
            </div>
            <div className="resume-contact-meta">
              <span>Phone: {personalInfo.phone}</span>
              <span>Email: {personalInfo.email}</span>
              <span>Address: {personalInfo.address}</span>
              <span>LinkedIn: {personalInfo.linkedin}</span>
              <span>
                D.O.B: {personalInfo.dob} | {personalInfo.gender} | {personalInfo.nationality}
              </span>
            </div>
          </header>

          <section className="resume-block">
            <h2>SUMMARY</h2>
            {summaryData.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </section>

          <section className="resume-block">
            <h2>EMPLOYMENT HISTORY</h2>
            {experienceData.map((exp) => (
              <div key={exp.id} className="resume-item">
                <div className="resume-item-head">
                  <strong>
                    {exp.role} – {exp.company}
                    {exp.employmentType === 'Freelancer' ? ' (Freelancer)' : ''}
                  </strong>
                  <span>{exp.period}</span>
                </div>
                <div className="resume-item-sub">{exp.location}</div>
                <ul>
                  {exp.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-block">
            <h2>EDUCATION</h2>
            {educationData.map((edu) => (
              <div key={edu.id} className="resume-item">
                <div className="resume-item-head">
                  <strong>
                    {edu.institution} – {edu.degree}
                  </strong>
                  <span>{edu.period}</span>
                </div>
                <div className="resume-item-sub">{edu.location}</div>
              </div>
            ))}
          </section>

          <section className="resume-block">
            <h2>SKILLS</h2>
            <p>{skillsData.map((s) => s.name).join(' • ')}</p>
          </section>

          <section className="resume-block">
            <h2>CERTIFICATIONS</h2>
            <ul>
              {certificationsData.map((c) => (
                <li key={c.id}>
                  {c.title} – {c.issuer}
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-block">
            <h2>PROJECTS</h2>
            <div className="resume-item">
              <strong>1. {project.title}</strong>
              <p>{project.description}</p>
              <ul>
                {project.features.map((f) => (
                  <li key={f.title}>
                    <strong>{f.title}:</strong> {f.detail}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="resume-block">
            <h2>HOBBIES</h2>
            <p>{hobbiesData.map((h) => h.name).join(' • ')}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
