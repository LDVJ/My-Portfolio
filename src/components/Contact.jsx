import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  return (
    <section id="contact" className="section placeholder-section">
      <div className="section-inner">
        <h2 className="section-title">Contact</h2>
        <p className="section-text">
          Open to Python Backend, FastAPI, AI Integration, and QA Automation opportunities. Reach out anytime.
        </p>

        <div className="contact-actions">
          <a href={PERSONAL_INFO.emailHref} className="btn btn-primary">
            <Mail size={17} strokeWidth={2} aria-hidden="true" />
            <span>{PERSONAL_INFO.email}</span>
          </a>
        </div>

        <div className="contact-meta-grid">
          <a href={PERSONAL_INFO.phoneHref} className="contact-pill">
            <Phone size={15} aria-hidden="true" />
            <span>{PERSONAL_INFO.phone}</span>
          </a>
          <span className="contact-pill">
            <MapPin size={15} aria-hidden="true" />
            <span>{PERSONAL_INFO.location}</span>
          </span>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-pill"
          >
            <Github size={15} aria-hidden="true" />
            <span>github.com/LDVJ</span>
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-pill"
          >
            <Linkedin size={15} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
