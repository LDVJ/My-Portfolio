export default function BackgroundLayer({ orbsVisible }) {
  return (
    <div className="bg-layer" aria-hidden="true">
      <div className={`bg-orbs${orbsVisible ? ' visible' : ''}`}>
        <div className="orb orb-cyan" />
        <div className="orb orb-purple" />
      </div>

      {/* LDVJ light-tracing SVG background */}
      <div className="bg-ldvj">
        <svg viewBox="0 0 900 320" width="100%" aria-hidden="true">
          <text
            x="450"
            y="250"
            textAnchor="middle"
            fontSize="280"
            fontFamily="Cormorant Garamond, serif"
            fontWeight="700"
            fontStyle="italic"
            fill="none"
            stroke="rgba(0,212,212,0.15)"
            strokeWidth="1"
          >
            LDVJ
          </text>
          <text
            className="ldvj-glow-text"
            x="450"
            y="250"
            textAnchor="middle"
            fontSize="280"
            fontFamily="Cormorant Garamond, serif"
            fontWeight="700"
            fontStyle="italic"
            fill="none"
            stroke="rgba(0,212,212,0.9)"
            strokeWidth="2"
          >
            LDVJ
          </text>
        </svg>
      </div>

      {/* Top-left honeycomb circuit */}
      <div className="bg-honeycomb bg-honeycomb--tl" aria-hidden="true">
        <svg className="honeycomb-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="tlCircuitGrad1" x1="0" y1="0" x2="260" y2="190" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="tlCircuitGrad2" x1="0" y1="0" x2="200" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="tlCircuitGrad3" x1="0" y1="0" x2="305" y2="305" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="tlCircuitGrad4" x1="0" y1="0" x2="140" y2="310" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
          </defs>
          <path className="honey-arc" d="M0,0 L60,0 L100,40 L155,40 L195,80 L260,80 L260,190" stroke="url(#tlCircuitGrad1)" style={{ '--arc-delay': '0s' }} />
          <path className="honey-arc" d="M0,0 L0,70 L45,115 L45,165 L90,210 L150,210 L200,260" stroke="url(#tlCircuitGrad2)" style={{ '--arc-delay': '0.8s' }} />
          <path className="honey-arc" d="M0,0 L40,40 L40,105 L105,170 L170,170 L215,215 L305,305" stroke="url(#tlCircuitGrad3)" style={{ '--arc-delay': '1.6s' }} />
          <path className="honey-arc" d="M0,0 L85,85 L85,135 L125,175 L125,240 L140,255 L140,310" stroke="url(#tlCircuitGrad4)" style={{ '--arc-delay': '2.4s' }} />
        </svg>
      </div>

      {/* Top-right honeycomb circuit */}
      <div className="bg-honeycomb bg-honeycomb--tr" aria-hidden="true">
        <svg className="honeycomb-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="trCircuitGrad1" x1="400" y1="0" x2="140" y2="190" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="trCircuitGrad2" x1="400" y1="0" x2="200" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="trCircuitGrad3" x1="400" y1="0" x2="95" y2="305" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="trCircuitGrad4" x1="400" y1="0" x2="260" y2="310" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
          </defs>
          <polygon points="452,0 426,45 374,45 348,0 374,-45 426,-45" className="hex" style={{ '--hex-opacity': 0.95 }} />
          <polygon points="452,90 426,135 374,135 348,90 374,45 426,45" className="hex" style={{ '--hex-opacity': 0.8 }} />
          <polygon points="452,180 426,225 374,225 348,180 374,135 426,135" className="hex" style={{ '--hex-opacity': 0.6 }} />
          <polygon points="374,45 348,90 296,90 270,45 296,0 348,0" className="hex" style={{ '--hex-opacity': 0.85 }} />
          <polygon points="374,135 348,180 296,180 270,135 296,90 348,90" className="hex" style={{ '--hex-opacity': 0.65 }} />
          <polygon points="374,225 348,270 296,270 270,225 296,180 348,180" className="hex" style={{ '--hex-opacity': 0.45 }} />
          <polygon points="296,0 270,45 218,45 192,0 218,-45 270,-45" className="hex" style={{ '--hex-opacity': 0.7 }} />
          <polygon points="296,90 270,135 218,135 192,90 218,45 270,45" className="hex" style={{ '--hex-opacity': 0.5 }} />
          <polygon points="296,180 270,225 218,225 192,180 218,135 270,135" className="hex" style={{ '--hex-opacity': 0.3 }} />
          <polygon points="218,45 192,90 140,90 114,45 140,0 192,0" className="hex" style={{ '--hex-opacity': 0.45 }} />
          <polygon points="218,135 192,180 140,180 114,135 140,90 192,90" className="hex" style={{ '--hex-opacity': 0.3 }} />
          <polygon points="218,225 192,270 140,270 114,225 140,180 192,180" className="hex" style={{ '--hex-opacity': 0.18 }} />
          <path className="honey-arc" d="M400,0 L340,0 L300,40 L245,40 L205,80 L140,80 L140,190" stroke="url(#trCircuitGrad1)" style={{ '--arc-delay': '0s' }} />
          <path className="honey-arc" d="M400,0 L400,70 L355,115 L355,165 L310,210 L250,210 L200,260" stroke="url(#trCircuitGrad2)" style={{ '--arc-delay': '0.8s' }} />
          <path className="honey-arc" d="M400,0 L360,40 L360,105 L295,170 L230,170 L185,215 L95,305" stroke="url(#trCircuitGrad3)" style={{ '--arc-delay': '1.6s' }} />
          <path className="honey-arc" d="M400,0 L315,85 L315,135 L275,175 L275,240 L260,255 L260,310" stroke="url(#trCircuitGrad4)" style={{ '--arc-delay': '2.4s' }} />
        </svg>
      </div>

      {/* Bottom-left honeycomb circuit */}
      <div className="bg-honeycomb bg-honeycomb--bl" aria-hidden="true">
        <svg className="honeycomb-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="blCircuitGrad1" x1="0" y1="400" x2="260" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="blCircuitGrad2" x1="0" y1="400" x2="200" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="blCircuitGrad3" x1="0" y1="400" x2="305" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="blCircuitGrad4" x1="0" y1="400" x2="140" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
          </defs>
          <polygon points="52,400 26,445 -26,445 -52,400 -26,355 26,355" className="hex" style={{ '--hex-opacity': 0.95 }} />
          <polygon points="52,310 26,355 -26,355 -52,310 -26,265 26,265" className="hex" style={{ '--hex-opacity': 0.8 }} />
          <polygon points="52,220 26,265 -26,265 -52,220 -26,175 26,175" className="hex" style={{ '--hex-opacity': 0.6 }} />
          <polygon points="130,355 104,400 52,400 26,355 52,310 104,310" className="hex" style={{ '--hex-opacity': 0.85 }} />
          <polygon points="130,265 104,310 52,310 26,265 52,220 104,220" className="hex" style={{ '--hex-opacity': 0.65 }} />
          <polygon points="130,175 104,220 52,220 26,175 52,130 104,130" className="hex" style={{ '--hex-opacity': 0.45 }} />
          <polygon points="208,400 182,445 130,445 104,400 130,355 182,355" className="hex" style={{ '--hex-opacity': 0.7 }} />
          <polygon points="208,310 182,355 130,355 104,310 130,265 182,265" className="hex" style={{ '--hex-opacity': 0.5 }} />
          <polygon points="208,220 182,265 130,265 104,220 130,175 182,175" className="hex" style={{ '--hex-opacity': 0.3 }} />
          <polygon points="286,355 260,400 208,400 182,355 208,310 260,310" className="hex" style={{ '--hex-opacity': 0.45 }} />
          <polygon points="286,265 260,310 208,310 182,265 208,220 260,220" className="hex" style={{ '--hex-opacity': 0.3 }} />
          <polygon points="286,175 260,220 208,220 182,175 208,130 260,130" className="hex" style={{ '--hex-opacity': 0.18 }} />
          <path className="honey-arc" d="M0,400 L60,400 L100,360 L155,360 L195,320 L260,320 L260,210" stroke="url(#blCircuitGrad1)" style={{ '--arc-delay': '0s' }} />
          <path className="honey-arc" d="M0,400 L0,330 L45,285 L45,235 L90,190 L150,190 L200,140" stroke="url(#blCircuitGrad2)" style={{ '--arc-delay': '0.8s' }} />
          <path className="honey-arc" d="M0,400 L40,360 L40,295 L105,230 L170,230 L215,185 L305,95" stroke="url(#blCircuitGrad3)" style={{ '--arc-delay': '1.6s' }} />
          <path className="honey-arc" d="M0,400 L85,315 L85,265 L125,225 L125,160 L140,145 L140,90" stroke="url(#blCircuitGrad4)" style={{ '--arc-delay': '2.4s' }} />
        </svg>
      </div>

      {/* Bottom-right honeycomb circuit */}
      <div className="bg-honeycomb bg-honeycomb--br" aria-hidden="true">
        <svg className="honeycomb-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="brCircuitGrad1" x1="400" y1="400" x2="140" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="brCircuitGrad2" x1="400" y1="400" x2="200" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="brCircuitGrad3" x1="400" y1="400" x2="95" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
            <linearGradient id="brCircuitGrad4" x1="400" y1="400" x2="260" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0,212,212,0.9)" />
              <stop offset="55%" stopColor="rgba(0,212,212,0)" />
              <stop offset="100%" stopColor="rgba(0,212,212,0)" />
            </linearGradient>
          </defs>
          <path className="honey-arc" d="M400,400 L340,400 L300,360 L245,360 L205,320 L140,320 L140,210" stroke="url(#brCircuitGrad1)" style={{ '--arc-delay': '0s' }} />
          <path className="honey-arc" d="M400,400 L400,330 L355,285 L355,235 L310,190 L250,190 L200,140" stroke="url(#brCircuitGrad2)" style={{ '--arc-delay': '0.8s' }} />
          <path className="honey-arc" d="M400,400 L360,360 L360,295 L295,230 L230,230 L185,185 L95,95" stroke="url(#brCircuitGrad3)" style={{ '--arc-delay': '1.6s' }} />
          <path className="honey-arc" d="M400,400 L315,315 L315,265 L275,225 L275,160 L260,145 L260,90" stroke="url(#brCircuitGrad4)" style={{ '--arc-delay': '2.4s' }} />
        </svg>
      </div>
    </div>
  );
}
