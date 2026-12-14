import { useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Layers,
  MapPin,
} from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  const [showAllTested, setShowAllTested] = useState(true);

  return (
    <section id="experience" className="section placeholder-section">
      <div className="section-inner section-inner--wide">
        <h2 className="section-title">Experience &amp; Education</h2>

        <div className="experience-layout">
          {/* Professional Experience Card */}
          <article className="glass-card experience-card">
            <div className="exp-header">
              <div>
                <div className="exp-badge">
                  <Briefcase size={14} aria-hidden="true" />
                  <span>Professional Experience</span>
                </div>
                <h3 className="exp-role">{EXPERIENCE.role}</h3>
                <div className="exp-company-row">
                  <span className="exp-meta-item">
                    <Building2 size={14} aria-hidden="true" />
                    {EXPERIENCE.company}
                  </span>
                  <span className="exp-meta-item">
                    <MapPin size={14} aria-hidden="true" />
                    {EXPERIENCE.location}
                  </span>
                </div>
              </div>
              <span className="period-pill">
                <Calendar size={13} aria-hidden="true" />
                {EXPERIENCE.period}
              </span>
            </div>

            <p className="exp-summary">{EXPERIENCE.summary}</p>

            <ul className="exp-bullets">
              {EXPERIENCE.responsibilities.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={15} className="bullet-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="tested-projects-wrap">
              <button
                type="button"
                className="tested-toggle-btn"
                onClick={() => setShowAllTested((prev) => !prev)}
                aria-expanded={showAllTested}
              >
                <span className="tested-toggle-label">
                  <Layers size={15} aria-hidden="true" />
                  <span>Projects Tested ({EXPERIENCE.testedProjects.length} Client Systems)</span>
                </span>
                {showAllTested ? (
                  <ChevronUp size={16} aria-hidden="true" />
                ) : (
                  <ChevronDown size={16} aria-hidden="true" />
                )}
              </button>

              {showAllTested && (
                <div className="tested-projects-grid">
                  {EXPERIENCE.testedProjects.map((proj) => (
                    <div key={proj.name} className="tested-project-item">
                      <div className="tested-project-head">
                        <span className="tested-project-name">{proj.name}</span>
                        <span className="tested-project-domain">{proj.domain}</span>
                      </div>
                      <p className="tested-project-desc">{proj.details}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>

          {/* Education Card */}
          <article className="glass-card education-card">
            <div className="exp-header">
              <div>
                <div className="exp-badge">
                  <GraduationCap size={14} aria-hidden="true" />
                  <span>Education</span>
                </div>
                <h3 className="exp-role">{EDUCATION.degree}</h3>
                <div className="exp-company-row">
                  <span className="exp-meta-item">
                    <Building2 size={14} aria-hidden="true" />
                    {EDUCATION.institution}
                  </span>
                </div>
              </div>
              <span className="period-pill">
                <Calendar size={13} aria-hidden="true" />
                {EDUCATION.period}
              </span>
            </div>

            <div className="edu-details">
              <span className="skill-tag edu-tag">
                <Award size={13} aria-hidden="true" />
                <span>{EDUCATION.score}</span>
              </span>
              <span className="skill-tag edu-tag">{EDUCATION.additional}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
