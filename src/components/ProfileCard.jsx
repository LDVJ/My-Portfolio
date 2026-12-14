import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ProfileCard() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="profile-card">
      <div className="profile-photo-wrap">
        <svg className="profile-orbit-svg" viewBox="0 0 340 340" xmlns="http://www.w3.org/2000/svg">
          {/* Ghost circle outline */}
          <circle cx="170" cy="170" r="155" fill="none" stroke="rgba(0,212,212,0.15)" strokeWidth="1" />
          {/* Electric tracing circle (animated) */}
          <circle
            cx="170"
            cy="170"
            r="155"
            fill="none"
            stroke="rgba(0,212,212,0.95)"
            strokeWidth="2"
            className="profile-electric-ring"
            style={{
              filter: 'drop-shadow(0 0 6px rgba(0,212,212,0.9)) drop-shadow(0 0 14px rgba(0,212,212,0.5))',
            }}
          />
          <defs>
            <path id="orbitPath" d="M170,170 m-130,0 a130,130 0 1,1 260,0 a130,130 0 1,1 -260,0" />
          </defs>
          <text
            className="orbit-text"
            fontSize="11"
            fill="rgba(0,212,212,0.7)"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="3"
          >
            <textPath href="#orbitPath">{PERSONAL_INFO.orbitText}</textPath>
          </text>
        </svg>

        <div className="profile-photo-inner">
          {!imgFailed && (
            <img
              src={PERSONAL_INFO.profileImage}
              alt={PERSONAL_INFO.name}
              className="profile-photo"
              onError={() => setImgFailed(true)}
            />
          )}
          <div
            className="profile-photo-fallback"
            style={{ display: imgFailed ? 'flex' : 'none' }}
          >
            JV
          </div>
        </div>
      </div>
    </article>
  );
}
