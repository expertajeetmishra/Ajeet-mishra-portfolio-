import { useState } from 'react';
import { Award, CheckCircle2, Building2 } from 'lucide-react';
import { certificationsData } from '../../data/resumeData';

export default function CertificationsSection() {
  const [selectedCertId, setSelectedCertId] = useState(certificationsData[0].id);
  const selectedCert =
    certificationsData.find((c) => c.id === selectedCertId) || certificationsData[0];

  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">06 / Certifications</span>
          <h2 className="section-title">Verified Technical Credentials</h2>
          <p className="section-subtitle">
            Select a credential card to view the specialized focus areas and core stack.
          </p>
        </div>

        <div className="certifications-layout">
          <div className="cert-cards-grid">
            {certificationsData.map((cert) => {
              const isSelected = cert.id === selectedCertId;
              return (
                <button
                  key={cert.id}
                  type="button"
                  className={`cert-card card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedCertId(cert.id)}
                >
                  <div className="cert-icon-wrap">
                    <Award size={22} />
                  </div>
                  <div className="cert-domain">{cert.domain}</div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <div className="cert-issuer">
                    <Building2 size={14} />
                    <span>{cert.issuer}</span>
                  </div>
                  <div className="cert-tags">
                    {cert.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="cert-detail-banner card" aria-live="polite">
            <div className="cert-detail-left">
              <span className="badge badge-live">Selected Credential</span>
              <h3>
                {selectedCert.title} — {selectedCert.issuer}
              </h3>
              <p>{selectedCert.focus}</p>
            </div>
            <div className="cert-detail-right">
              {selectedCert.tags.map((tag) => (
                <div key={tag} className="cert-check-item">
                  <CheckCircle2 size={15} />
                  <span>{tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
