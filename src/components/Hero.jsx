import { useEffect, useState } from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import ProfileCard from './ProfileCard';

export default function Hero({ onOrbsVisible }) {
  const [visibleSteps, setVisibleSteps] = useState({
    label: false,
    name: false,
    typing: false,
    description: false,
    cta: false,
    card: false,
  });
  const [typedText, setTypedText] = useState('');
  const [typingStarted, setTypingStarted] = useState(false);

  // Staggered entrance animation matching original schedule
  useEffect(() => {
    const timers = [
      setTimeout(() => onOrbsVisible(), 200),
      setTimeout(() => setVisibleSteps((prev) => ({ ...prev, label: true })), 400),
      setTimeout(() => setVisibleSteps((prev) => ({ ...prev, name: true })), 600),
      setTimeout(() => {
        setVisibleSteps((prev) => ({ ...prev, typing: true }));
        setTypingStarted(true);
      }, 800),
      setTimeout(() => setVisibleSteps((prev) => ({ ...prev, description: true })), 1000),
      setTimeout(() => setVisibleSteps((prev) => ({ ...prev, cta: true })), 1200),
      setTimeout(() => setVisibleSteps((prev) => ({ ...prev, card: true })), 1400),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onOrbsVisible]);

  // Typing loop effect
  useEffect(() => {
    if (!typingStarted) return undefined;

    const phrases = PERSONAL_INFO.typingPhrases;
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId = null;

    const tick = () => {
      const currentPhrase = phrases[phraseIndex];

      if (!isDeleting) {
        charIndex += 1;
        setTypedText(currentPhrase.substring(0, charIndex));

        if (charIndex === currentPhrase.length) {
          isDeleting = true;
          timeoutId = setTimeout(tick, 2000);
          return;
        }
        timeoutId = setTimeout(tick, 80);
      } else {
        charIndex -= 1;
        setTypedText(currentPhrase.substring(0, charIndex));

        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timeoutId = setTimeout(tick, 400);
          return;
        }
        timeoutId = setTimeout(tick, 45);
      }
    };

    timeoutId = setTimeout(tick, 0);
    return () => clearTimeout(timeoutId);
  }, [typingStarted]);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero section">
      <div className="hero-inner">
        <div className="hero-content">
          <p className={`hero-label anim-item${visibleSteps.label ? ' visible' : ''}`}>
            {PERSONAL_INFO.label}
          </p>
          <h1 className={`hero-name anim-item${visibleSteps.name ? ' visible' : ''}`}>
            {PERSONAL_INFO.name}
          </h1>
          <p className={`hero-typing anim-item${visibleSteps.typing ? ' visible' : ''}`}>
            <span id="typingText">{typedText}</span>
            <span className="typing-cursor" aria-hidden="true">|</span>
          </p>
          <p className={`hero-description anim-item${visibleSteps.description ? ' visible' : ''}`}>
            {PERSONAL_INFO.heroDescription}
          </p>
          <div className={`hero-cta anim-item${visibleSteps.cta ? ' visible' : ''}`}>
            <a href={PERSONAL_INFO.emailHref} className="btn btn-primary">
              <Mail size={17} strokeWidth={2} aria-hidden="true" />
              <span>Hire Me</span>
            </a>
            <a href="#projects" className="btn btn-secondary" onClick={scrollToProjects}>
              <span>View My Work</span>
              <ArrowDownRight size={17} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={`hero-card-wrap anim-item${visibleSteps.card ? ' visible' : ''}`}>
          <ProfileCard />
        </div>
      </div>
    </section>
  );
}
