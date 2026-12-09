/* Retrato SVG de respaldo cuando no existe foto del alumno */
export function fallbackPortrait(skin, hair, shirt, glasses = false, headphones = false, beard = false) {
  return `
    <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgPortrait" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#93c5fd"/>
          <stop offset="100%" stop-color="#3b82f6"/>
        </linearGradient>
      </defs>
      <rect width="200" height="220" fill="url(#bgPortrait)"/>
      <circle cx="100" cy="95" r="72" fill="rgba(255,255,255,0.16)"/>
      <path d="M28 220 C28 166, 172 166, 172 220 Z" fill="${shirt}" stroke="#1c2430" stroke-width="3"/>
      <polygon points="80,170 100,196 120,170" fill="#f1f5f9" stroke="#1c2430" stroke-width="2.2"/>
      <circle cx="140" cy="198" r="8" fill="#6b1d2f"/>
      <rect x="86" y="138" width="28" height="36" rx="8" fill="${skin}" stroke="#1c2430" stroke-width="2.6"/>
      <ellipse cx="100" cy="100" rx="44" ry="52" fill="${skin}" stroke="#1c2430" stroke-width="3"/>
      <path d="M55 94 C52 42, 148 42, 145 94 C138 66, 62 66, 55 94 Z" fill="${hair}" stroke="#1c2430" stroke-width="3"/>
      <path d="M71 85 Q82 80 90 85" stroke="#1c2430" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M110 85 Q118 80 129 85" stroke="#1c2430" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <circle cx="81" cy="95" r="4.5" fill="#1c2430"/>
      <circle cx="119" cy="95" r="4.5" fill="#1c2430"/>
      <path d="M100 97 L96 112 L103 114" stroke="#1c2430" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M87 127 Q100 135 113 127" stroke="#1c2430" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      ${beard ? '<path d="M62 114 Q100 162 138 114" stroke="#3a2e28" stroke-width="5.5" fill="none" opacity="0.6"/>' : ''}
      ${glasses ? '<rect x="65" y="85" width="29" height="19" rx="4" fill="rgba(255,255,255,0.18)" stroke="#3b2818" stroke-width="3"/><rect x="106" y="85" width="29" height="19" rx="4" fill="rgba(255,255,255,0.18)" stroke="#3b2818" stroke-width="3"/><line x1="94" y1="94" x2="106" y2="94" stroke="#3b2818" stroke-width="3"/>' : ''}
      ${headphones ? '<rect x="44" y="78" width="13" height="38" rx="6" fill="#ece4cf" stroke="#1c2430" stroke-width="2.6"/><rect x="143" y="78" width="13" height="38" rx="6" fill="#ece4cf" stroke="#1c2430" stroke-width="2.6"/><path d="M50 78 C50 32, 150 32, 150 78" fill="none" stroke="#ece4cf" stroke-width="7.5"/>' : ''}
    </svg>
  `;
}
