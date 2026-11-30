import { useState } from 'react';
import {
  Utensils,
  ShieldCheck,
  Bell,
  Users,
  Smartphone,
  Server,
  ClipboardList,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { projectsData } from '../../data/resumeData';

const FEATURE_ICONS = [
  Users,
  ClipboardList,
  Utensils,
  ShieldCheck,
  Bell,
  Smartphone,
  Server,
];

export default function ProjectsSection() {
  const project = projectsData[0];
  const [activeModule, setActiveModule] = useState('donor');
  const [simulatedAlert, setSimulatedAlert] = useState(null);

  const moduleData = project.roleSimulations[activeModule];

  const handleSimulateAction = () => {
    const messages = {
      donor: 'Donation #WF-204 submitted -> Real-time alert dispatched to nearby NGOs!',
      ngo: 'Pickup request #PK-89 confirmed -> Donor notified with 25 min ETA!',
      admin: 'Monthly Impact Report generated via Spring Boot REST API (/api/admin/reports).',
    };
    setSimulatedAlert(messages[activeModule]);
  };

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 / Featured Project</span>
          <h2 className="section-title">{project.title}</h2>
          <p className="section-subtitle">{project.subtitle}</p>
        </div>

        <div className="project-showcase card">
          <div className="project-overview">
            <div className="project-badge-row">
              <span className="badge badge-live">Full-Stack Web Application</span>
              <span className="badge badge-type">Spring Boot + Responsive Frontend</span>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="tech-tag-row">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <h3 className="project-subheading">Key Features Implemented</h3>
            <div className="project-features-grid">
              {project.features.map((feat, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <div key={feat.title} className="feature-item">
                    <div className="feature-icon">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h4 className="feature-title">{feat.title}</h4>
                      <p className="feature-detail">{feat.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="project-simulator">
            <div className="simulator-header">
              <div>
                <span className="simulator-eyebrow">Interactive Architecture Explorer</span>
                <h3 className="simulator-title">Explore User Role Workflows</h3>
              </div>
            </div>

            <div className="simulator-tabs" role="tablist" aria-label="Project user role modules">
              {Object.entries(project.roleSimulations).map(([key, mod]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeModule === key}
                  className={`sim-tab ${activeModule === key ? 'active' : ''}`}
                  onClick={() => {
                    setActiveModule(key);
                    setSimulatedAlert(null);
                  }}
                >
                  {mod.label}
                </button>
              ))}
            </div>

            <div className="simulator-body" role="tabpanel">
              <div className="sim-actor-bar">
                <span className="sim-actor-label">Actor:</span>
                <strong>{moduleData.actor}</strong>
              </div>
              <p className="sim-goal">{moduleData.goal}</p>

              <ul className="sim-actions-list">
                {moduleData.actions.map((act, i) => (
                  <li key={i}>
                    <CheckCircle2 size={15} />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>

              <div className="sim-payload-box">
                <div className="sim-payload-title">Sample Module State / API Payload</div>
                <pre className="sim-payload-code">
                  {JSON.stringify(moduleData.samplePayload, null, 2)}
                </pre>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-sm sim-trigger-btn"
                onClick={handleSimulateAction}
              >
                <span>Simulate {moduleData.label} Flow</span>
                <ArrowRight size={15} />
              </button>

              {simulatedAlert && (
                <div className="sim-alert" role="status">
                  <Bell size={15} />
                  <span>{simulatedAlert}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
