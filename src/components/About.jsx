import { Github, Linkedin, Mail, MapPin, Phone, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { PERSONAL_INFO, SKILL_TIERS } from '../data/portfolioData';

const TIER_ICONS = {
  Strong: ShieldCheck,
  Working: Wrench,
  Learning: Sparkles,
};

export default function About() {
  return (
    <section id="about" className="section placeholder-section">
      <div className="section-inner">
        <h2 className="section-title">About</h2>
        <p className="section-text">{PERSONAL_INFO.aboutSummary}</p>

        <div className="about-meta">
          <span className="meta-pill">
            <MapPin size={14} aria-hidden="true" />
            {PERSONAL_INFO.location}
          </span>
          <a href={PERSONAL_INFO.phoneHref} className="meta-pill meta-pill--link">
            <Phone size={14} aria-hidden="true" />
            {PERSONAL_INFO.phone}
          </a>
        </div>

        <div className="skills-tiers">
          {SKILL_TIERS.map(({ tier, items }) => {
            const TierIcon = TIER_ICONS[tier] || Sparkles;
            return (
              <div key={tier} className="skill-tier-group">
                <h3 className="skill-tier-heading">
                  <TierIcon size={14} aria-hidden="true" />
                  <span>{tier}</span>
                </h3>
                <div className="skills-tags">
                  {items.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="social-links">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={20} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a href={PERSONAL_INFO.emailHref} aria-label="Email">
            <Mail size={20} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
