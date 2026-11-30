import { useMemo, useState } from 'react';
import { Search, Sparkles, X } from 'lucide-react';
import { skillsData } from '../../data/resumeData';

const CATEGORIES = [
  'All',
  'Backend & Java',
  'Frontend',
  'Data & Cloud',
  'Core CS & Analytics',
];

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSkillName, setActiveSkillName] = useState(skillsData[0].name);

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return skillsData.filter((skill) => {
      const matchesCat =
        selectedCategory === 'All' || skill.category === selectedCategory;
      const matchesQuery =
        !q ||
        skill.name.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q) ||
        skill.usage.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const activeSkill =
    skillsData.find((s) => s.name === activeSkillName) ||
    filteredSkills[0] ||
    skillsData[0];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 / Technical Skills</span>
          <h2 className="section-title">Full-Stack &amp; Analytical Toolkit</h2>
          <p className="section-subtitle">
            Search or filter by domain, and click any skill card to see how it is applied in
            training sessions and projects.
          </p>
        </div>

        <div className="skills-controls">
          <div className="filter-pills" role="group" aria-label="Skill category filters">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? skillsData.length
                  : skillsData.filter((s) => s.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category} <span className="pill-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. Spring Boot, React, DSA)..."
              aria-label="Search skills"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="skills-layout">
          <div className="skills-grid">
            {filteredSkills.length === 0 ? (
              <div className="empty-state card">
                <p>No skills matched &ldquo;{searchQuery}&rdquo;. Try another keyword.</p>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredSkills.map((skill) => {
                const isSelected = activeSkill?.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    className={`skill-card card ${isSelected ? 'selected' : ''}`}
                    onClick={() => setActiveSkillName(skill.name)}
                  >
                    <div className="skill-card-top">
                      <span className="skill-category-tag">{skill.category}</span>
                      <span className="skill-level-badge">{skill.level}</span>
                    </div>
                    <h3 className="skill-name">{skill.name}</h3>
                    <p className="skill-preview">{skill.usage}</p>
                  </button>
                );
              })
            )}
          </div>

          <aside className="skill-inspector card" aria-live="polite">
            <div className="inspector-badge">
              <Sparkles size={14} />
              <span>Skill Spotlight</span>
            </div>
            <h3 className="inspector-title">{activeSkill.name}</h3>
            <div className="inspector-meta">
              <span className="chip">{activeSkill.category}</span>
              <span className="chip chip-accent">{activeSkill.level}</span>
            </div>
            <p className="inspector-desc">{activeSkill.usage}</p>
            <div className="inspector-footer">
              <span className="inspector-note">
                Click any skill tile to inspect its role across training &amp; project delivery.
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
