const MOTIFS = {
  circuit: (accent) => `
    <g opacity="0.22" stroke="${accent}" stroke-width="1.5" fill="none">
      <circle cx="240" cy="140" r="55" />
      <circle cx="240" cy="140" r="24" />
      <path d="M40 140 H185 M240 20 V85 M240 195 V310 M110 70 L195 110 M280 175 L310 220" />
      <circle cx="110" cy="70" r="5" fill="${accent}" />
      <circle cx="40" cy="140" r="5" fill="${accent}" />
      <circle cx="240" cy="20" r="5" fill="${accent}" />
    </g>`,
  waves: (accent) => `
    <g opacity="0.25" stroke="${accent}" stroke-width="2" fill="none">
      <path d="M-20 120 Q 75 60 170 120 T 360 120" />
      <path d="M-20 150 Q 75 90 170 150 T 360 150" />
      <path d="M-20 180 Q 75 120 170 180 T 360 180" />
      <path d="M-20 210 Q 75 150 170 210 T 360 210" />
    </g>`,
  arch: (accent) => `
    <g opacity="0.22" stroke="${accent}" stroke-width="2" fill="none">
      <path d="M80 320 V150 A80 80 0 0 1 240 150 V320" />
      <path d="M110 320 V160 A50 50 0 0 1 210 160 V320" />
      <circle cx="160" cy="110" r="18" fill="${accent}" opacity="0.35" />
    </g>`,
  grid: (accent) => `
    <g opacity="0.18" stroke="${accent}" stroke-width="1.2" fill="none">
      <rect x="40" y="60" width="90" height="90" rx="8" />
      <rect x="150" y="60" width="120" height="90" rx="8" />
      <rect x="40" y="170" width="150" height="80" rx="8" />
      <circle cx="245" cy="210" r="38" fill="${accent}" opacity="0.28" />
    </g>`,
  prism: (accent) => `
    <g opacity="0.24" fill="${accent}">
      <polygon points="160,55 270,220 50,220" opacity="0.25" />
      <polygon points="195,85 285,240 110,240" fill="none" stroke="${accent}" stroke-width="2" />
      <line x1="160" y1="55" x2="160" y2="260" stroke="${accent}" stroke-width="1.5" />
    </g>`,
  orb: (accent) => `
    <g opacity="0.26">
      <circle cx="220" cy="130" r="90" fill="${accent}" opacity="0.25" />
      <circle cx="135" cy="190" r="65" fill="none" stroke="${accent}" stroke-width="2" />
      <circle cx="220" cy="130" r="42" fill="none" stroke="${accent}" stroke-width="1.5" stroke-dasharray="5 5" />
    </g>`,
  botanical: (accent) => `
    <g opacity="0.24" stroke="${accent}" stroke-width="2" fill="none">
      <path d="M160 280 C160 180, 220 120, 270 70" />
      <path d="M178 210 C125 190, 100 150, 115 110 C150 120, 175 160, 178 210 Z" fill="${accent}" opacity="0.2" />
      <path d="M198 160 C245 150, 275 118, 268 85 C235 92, 208 122, 198 160 Z" fill="${accent}" opacity="0.2" />
    </g>`,
  compass: (accent) => `
    <g opacity="0.22" stroke="${accent}" stroke-width="1.8" fill="none">
      <circle cx="160" cy="160" r="85" />
      <circle cx="160" cy="160" r="65" stroke-dasharray="4 6" />
      <polygon points="160,85 178,160 160,235 142,160" fill="${accent}" opacity="0.22" />
    </g>`,
};

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapTitle(title, maxChars = 17, maxLines = 3) {
  const words = String(title || 'Untitled E-Book').trim().split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word.length > maxChars ? word.slice(0, maxChars - 1) + '…' : word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

export function generateBookCover({
  title = 'Digital E-Book',
  author = 'Editorial Author',
  category = 'Digital Edition',
  bgStart = '#0F172A',
  bgEnd = '#1E293B',
  accent = '#F43F5E',
  motif = 'prism',
}) {
  const lines = wrapTitle(title, 16, 3);
  const motifSvg = (MOTIFS[motif] || MOTIFS.prism)(accent);

  const titleTextNodes = lines
    .map(
      (line, idx) =>
        `<text x="28" y="${210 + idx * 32}" font-family="Georgia, serif" font-size="25" font-weight="700" fill="#FFFFFF" letter-spacing="-0.3">${escapeXml(
          line
        )}</text>`
    )
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}" />
        <stop offset="100%" stop-color="${bgEnd}" />
      </linearGradient>
    </defs>
    <rect width="300" height="400" fill="url(#bg)" rx="10" />
    <rect x="0" y="0" width="12" height="400" fill="#000000" opacity="0.22" />
    <rect x="12" y="0" width="2" height="400" fill="#FFFFFF" opacity="0.14" />
    ${motifSvg}
    <rect x="28" y="28" width="142" height="22" rx="11" fill="${accent}" opacity="0.92" />
    <text x="40" y="43" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" letter-spacing="0.8">${escapeXml(
    category.toUpperCase().slice(0, 18)
  )}</text>
    <rect x="28" y="168" width="44" height="4" rx="2" fill="${accent}" />
    ${titleTextNodes}
    <line x1="28" y1="336" x2="272" y2="336" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="1" />
    <text x="28" y="358" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">${escapeXml(
    author.slice(0, 26)
  )}</text>
    <text x="28" y="376" font-family="Arial, sans-serif" font-size="8" font-weight="700" fill="${accent}" letter-spacing="0.8">EDUCATIONAL DOWNLOADABLE EBOOK</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function generateHeroBannerImage({
  label = 'COLORING ADVENTURES',
  bgStart = '#0891B2',
  bgMid = '#06B6D4',
  bgEnd = '#3B82F6',
  accent = '#F43F70',
  secondary = '#FBBF24',
  variant = 'fest',
}) {
  const starsAndDoodles = `
    <g opacity="0.9">
      <circle cx="95" cy="95" r="10" fill="#FFFFFF" opacity="0.22" />
      <circle cx="1320" cy="88" r="14" fill="${secondary}" opacity="0.4" />
      <circle cx="820" cy="65" r="7" fill="#FFFFFF" opacity="0.35" />
      <circle cx="1370" cy="390" r="18" fill="${accent}" opacity="0.25" />
      <path d="M740 440 Q 775 410 810 440 T 880 440" fill="none" stroke="${secondary}" stroke-width="5" stroke-linecap="round" opacity="0.35" />
      <path d="M1140 85 L1147 103 L1166 105 L1151 117 L1156 135 L1140 125 L1124 135 L1129 117 L1114 105 L1133 103 Z" fill="${secondary}" opacity="0.42" />
      <path d="M720 115 L725 128 L738 129 L728 137 L731 150 L720 143 L709 150 L712 137 L702 129 L715 128 Z" fill="#FFFFFF" opacity="0.35" />
    </g>`;

  const art =
    variant === 'tech'
      ? `
        <g opacity="0.32">
          <circle cx="1140" cy="240" r="165" fill="#FFFFFF" opacity="0.14" />
          <circle cx="1140" cy="240" r="115" fill="none" stroke="${secondary}" stroke-width="4" stroke-dasharray="10 10" />
          <circle cx="1290" cy="145" r="65" fill="${accent}" opacity="0.24" />
          <path d="M900 390 C 980 310, 1080 310, 1160 390 C 1220 450, 1320 450, 1380 390" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.32" />
        </g>`
      : variant === 'wealth'
        ? `
        <g opacity="0.32">
          <circle cx="1180" cy="190" r="150" fill="${secondary}" opacity="0.22" />
          <circle cx="1270" cy="325" r="110" fill="#FFFFFF" opacity="0.15" />
          <path d="M760 445 Q 920 350 1060 380 T 1380 220" fill="none" stroke="${secondary}" stroke-width="6" stroke-linecap="round" />
          <path d="M760 475 Q 930 395 1070 420 T 1380 275" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round" />
        </g>`
        : `
        <g opacity="0.32">
          <circle cx="1140" cy="215" r="200" fill="#FFFFFF" opacity="0.14" />
          <circle cx="1250" cy="350" r="130" fill="${secondary}" opacity="0.24" />
          <rect x="860" y="75" width="165" height="225" rx="20" transform="rotate(-9 860 75)" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="3" />
          <rect x="1040" y="105" width="175" height="240" rx="20" transform="rotate(7 1040 105)" fill="#FFFFFF" fill-opacity="0.16" stroke="${secondary}" stroke-opacity="0.45" stroke-width="3" />
        </g>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 520" width="1440" height="520">
    <defs>
      <linearGradient id="hbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}" />
        <stop offset="52%" stop-color="${bgMid}" />
        <stop offset="100%" stop-color="${bgEnd}" />
      </linearGradient>
    </defs>
    <rect width="1440" height="520" fill="url(#hbg)" />
    <circle cx="160" cy="460" r="220" fill="#FFFFFF" opacity="0.12" />
    <circle cx="1360" cy="60" r="140" fill="${secondary}" opacity="0.16" />
    ${art}
    ${starsAndDoodles}
    <text x="1280" y="485" text-anchor="end" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF" fill-opacity="0.45" letter-spacing="2">${escapeXml(
    label
  )}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function generateCategoryArtwork({
  bgStart = '#EEF2FF',
  bgEnd = '#C7D2FE',
  accent = '#4F46E5',
}) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="400" height="240">
    <defs>
      <linearGradient id="cbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}" />
        <stop offset="100%" stop-color="${bgEnd}" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#cbg)" />
    <circle cx="330" cy="48" r="85" fill="${accent}" opacity="0.16" />
    <circle cx="65" cy="200" r="65" fill="${accent}" opacity="0.12" />
    <!-- Stylized Open E-Book & Pages Illustration -->
    <g transform="translate(95 45)">
      <rect x="8" y="18" width="194" height="132" rx="12" fill="#0F172A" opacity="0.12" />
      <rect x="0" y="10" width="194" height="132" rx="12" fill="#FFFFFF" stroke="${accent}" stroke-opacity="0.25" stroke-width="2" />
      <line x1="97" y1="18" x2="97" y2="134" stroke="#E2E8F0" stroke-width="2" />
      <rect x="18" y="30" width="60" height="8" rx="4" fill="${accent}" opacity="0.85" />
      <rect x="18" y="48" width="64" height="5" rx="2.5" fill="#94A3B8" opacity="0.45" />
      <rect x="18" y="60" width="54" height="5" rx="2.5" fill="#94A3B8" opacity="0.45" />
      <rect x="18" y="72" width="60" height="5" rx="2.5" fill="#94A3B8" opacity="0.45" />
      <rect x="18" y="92" width="62" height="30" rx="6" fill="${accent}" opacity="0.15" />
      <rect x="114" y="30" width="62" height="44" rx="8" fill="${accent}" opacity="0.2" />
      <circle cx="145" cy="52" r="11" fill="${accent}" opacity="0.7" />
      <rect x="114" y="86" width="62" height="5" rx="2.5" fill="#94A3B8" opacity="0.45" />
      <rect x="114" y="98" width="50" height="5" rx="2.5" fill="#94A3B8" opacity="0.45" />
      <rect x="114" y="110" width="56" height="5" rx="2.5" fill="#94A3B8" opacity="0.45" />
    </g>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
