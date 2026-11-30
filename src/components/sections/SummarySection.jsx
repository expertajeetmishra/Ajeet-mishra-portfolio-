import { useState } from 'react';
import { BookOpen, MonitorPlay, Target, CheckCircle2 } from 'lucide-react';
import { summaryData } from '../../data/resumeData';

const PILLAR_ICONS = {
  curriculum: BookOpen,
  delivery: MonitorPlay,
  mentorship: Target,
};

export default function SummarySection() {
  const [selectedPillarId, setSelectedPillarId] = useState(summaryData.pillars[0].id);
  const selectedPillar =
    summaryData.pillars.find((p) => p.id === selectedPillarId) || summaryData.pillars[0];

  return (
    <section id="summary" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 / Profile Summary</span>
          <h2 className="section-title">Bridging Theory with Real-World Engineering</h2>
          <p className="section-subtitle">
            3+ years of dedicated technical instruction empowering learners across Java Full Stack,
            Python, Frontend, Databases, and DSA.
          </p>
        </div>

        <div className="summary-layout">
          <div className="summary-narrative card">
            {summaryData.paragraphs.map((text, idx) => (
              <p key={idx} className="summary-paragraph">
                {text}
              </p>
            ))}

            <div className="summary-quick-badges">
              <span className="chip">Offline &amp; Online Sessions</span>
              <span className="chip">Real-World Projects</span>
              <span className="chip">Hands-On Coding Labs</span>
              <span className="chip">Placement &amp; Mock Interviews</span>
            </div>
          </div>

          <div className="summary-pillars-panel card">
            <div className="pillar-selector" role="tablist" aria-label="Training focus pillars">
              {summaryData.pillars.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id] || BookOpen;
                const isActive = pillar.id === selectedPillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`pillar-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedPillarId(pillar.id)}
                  >
                    <Icon size={18} />
                    <span>{pillar.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="pillar-detail" role="tabpanel">
              <span className="pillar-subtitle">{selectedPillar.subtitle}</span>
              <h3 className="pillar-title">{selectedPillar.title}</h3>
              <p className="pillar-desc">{selectedPillar.description}</p>

              <div className="pillar-highlights">
                {selectedPillar.highlights.map((item) => (
                  <div key={item} className="pillar-highlight-item">
                    <CheckCircle2 size={15} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
