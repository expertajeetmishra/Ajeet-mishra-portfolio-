import { useState } from 'react';
import { Trophy, Music, User, Globe, CalendarDays, MapPin } from 'lucide-react';
import { hobbiesData, personalInfo } from '../../data/resumeData';

const HOBBY_ICONS = {
  cricket: Trophy,
  singing: Music,
};

export default function HobbiesSection() {
  const [activeHobby, setActiveHobby] = useState(hobbiesData[0].id);

  return (
    <section id="hobbies" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">07 / Hobbies &amp; Personal Profile</span>
          <h2 className="section-title">Beyond the Classroom</h2>
          <p className="section-subtitle">
            Personal interests and profile details that shape energy, discipline, and communication.
          </p>
        </div>

        <div className="hobbies-layout">
          <div className="hobbies-grid">
            {hobbiesData.map((hobby) => {
              const Icon = HOBBY_ICONS[hobby.id] || Trophy;
              const isSelected = activeHobby === hobby.id;
              return (
                <article
                  key={hobby.id}
                  className={`hobby-card card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setActiveHobby(hobby.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveHobby(hobby.id);
                    }
                  }}
                >
                  <div className="hobby-icon">
                    <Icon size={24} />
                  </div>
                  <h3 className="hobby-name">{hobby.name}</h3>
                  <p className="hobby-tagline">{hobby.tagline}</p>
                  <p className="hobby-desc">{hobby.description}</p>
                </article>
              );
            })}
          </div>

          <aside className="personal-profile-card card">
            <h3 className="profile-card-title">Personal Details</h3>
            <div className="profile-details-list">
              <div className="profile-detail-row">
                <CalendarDays size={16} />
                <div>
                  <span className="detail-label">Date of Birth</span>
                  <strong className="detail-value">{personalInfo.dob}</strong>
                </div>
              </div>
              <div className="profile-detail-row">
                <User size={16} />
                <div>
                  <span className="detail-label">Gender</span>
                  <strong className="detail-value">{personalInfo.gender}</strong>
                </div>
              </div>
              <div className="profile-detail-row">
                <Globe size={16} />
                <div>
                  <span className="detail-label">Nationality</span>
                  <strong className="detail-value">{personalInfo.nationality}</strong>
                </div>
              </div>
              <div className="profile-detail-row">
                <MapPin size={16} />
                <div>
                  <span className="detail-label">Current Address</span>
                  <strong className="detail-value">{personalInfo.address}</strong>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
