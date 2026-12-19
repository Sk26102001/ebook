import heroBanner1Img from '../assets/hero/hero-banner-1.jpg';
import heroBanner2Img from '../assets/hero/hero-banner-2.jpg';
import heroBanner3Img from '../assets/hero/hero-banner-3.jpg';
import kidsDrawingImg from '../assets/kids-drawing-hero.jpg';
import techCatImg from '../assets/categories/tech-ai.jpg';
import businessCatImg from '../assets/categories/business-startups.jpg';
import financeCatImg from '../assets/categories/finance-investing.jpg';
import growthCatImg from '../assets/categories/self-growth.jpg';
import designCatImg from '../assets/categories/design-creative.jpg';
import examsCatImg from '../assets/categories/competitive-exams.jpg';
import fictionCatImg from '../assets/categories/fiction-literature.jpg';
import wellnessCatImg from '../assets/categories/health-wellness.jpg';

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text, maxChars = 24, maxLines = 2) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word.length > maxChars ? `${word.slice(0, maxChars - 1)}...` : word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

const LINE_ART_BY_CATEGORY = {
  'cat-tech': `
    <!-- Cute Printable Robot & Rocket Coloring Line Art -->
    <g stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <line x1="150" y1="88" x2="150" y2="106" />
      <circle cx="150" cy="82" r="6" />
      <rect x="96" y="106" width="108" height="74" rx="22" fill="#FFFFFF" />
      <circle cx="128" cy="138" r="10" />
      <circle cx="128" cy="138" r="3.5" fill="#1E293B" />
      <circle cx="172" cy="138" r="10" />
      <circle cx="172" cy="138" r="3.5" fill="#1E293B" />
      <path d="M134 159 Q150 170 166 159" />
      <rect x="82" y="128" width="14" height="28" rx="7" />
      <rect x="204" y="128" width="14" height="28" rx="7" />
      <rect x="104" y="186" width="92" height="86" rx="18" fill="#FFFFFF" />
      <rect x="122" y="204" width="56" height="40" rx="8" />
      <path d="M134 224 L145 214 L156 226 L167 216" />
      <path d="M104 202 L72 224 Q64 230 70 238 L88 228" />
      <path d="M196 202 L228 224 Q236 230 230 238 L212 228" />
      <rect x="118" y="272" width="22" height="36" rx="8" />
      <rect x="160" y="272" width="22" height="36" rx="8" />
      <path d="M110 308 H144 Q148 318 130 320 H110 Z" />
      <path d="M156 308 H190 Q194 318 176 320 H156 Z" />
      <path d="M54 106 L59 116 L70 117 L62 124 L64 135 L54 129 L44 135 L46 124 L38 117 L49 116 Z" />
      <circle cx="242" cy="112" r="14" />
      <path d="M236 112 Q242 119 248 112" />
      <path d="M54 275 Q68 260 80 275" stroke-dasharray="4 4" />
    </g>`,
  'cat-finance': `
    <!-- Printable ABC & 123 Tracing Sheet Line Art -->
    <g stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <rect x="42" y="92" width="98" height="106" rx="16" fill="#FFFFFF" />
      <rect x="160" y="92" width="98" height="106" rx="16" fill="#FFFFFF" />
      <path d="M72 166 L91 114 L110 166 M79 149 H103" stroke-width="4" />
      <path d="M192 166 V114 H212 Q226 114 226 127 Q226 138 212 139 H192 M214 139 Q230 140 230 153 Q230 166 213 166 H192" stroke-width="4" />
      <rect x="42" y="214" width="216" height="98" rx="16" fill="#FFFFFF" />
      <line x1="60" y1="246" x2="240" y2="246" stroke="#94A3B8" stroke-dasharray="5 5" stroke-width="1.5" />
      <line x1="60" y1="274" x2="240" y2="274" stroke="#94A3B8" stroke-dasharray="5 5" stroke-width="1.5" />
      <text x="78" y="270" font-family="Arial, sans-serif" font-size="38" font-weight="800" fill="none" stroke="#1E293B" stroke-width="2" stroke-dasharray="4 3">1  2  3</text>
      <circle cx="88" cy="296" r="6" />
      <circle cx="110" cy="296" r="6" />
      <circle cx="150" cy="296" r="6" />
      <circle cx="172" cy="296" r="6" />
      <circle cx="194" cy="296" r="6" />
    </g>`,
  'cat-fiction': `
    <!-- Printable Fairytale Castle & Unicorn Star Coloring Art -->
    <g stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <rect x="78" y="182" width="144" height="122" rx="6" fill="#FFFFFF" />
      <rect x="52" y="152" width="38" height="152" rx="4" fill="#FFFFFF" />
      <rect x="210" y="152" width="38" height="152" rx="4" fill="#FFFFFF" />
      <rect x="122" y="128" width="56" height="54" rx="4" fill="#FFFFFF" />
      <polygon points="48,152 71,106 94,152" fill="#FFFFFF" />
      <polygon points="206,152 229,106 252,152" fill="#FFFFFF" />
      <polygon points="116,128 150,76 184,128" fill="#FFFFFF" />
      <path d="M126 304 V246 A24 24 0 0 1 174 246 V304 Z" />
      <circle cx="150" cy="154" r="10" />
      <path d="M150 76 V58 H172 L166 65 L172 72 H150" />
      <path d="M44 96 Q60 80 76 96" />
      <path d="M220 90 L224 98 L233 99 L226 105 L228 114 L220 109 L212 114 L214 105 L207 99 L216 98 Z" />
    </g>`,
  'cat-exams': `
    <!-- Printable Space Rocket & Planets Coloring Art -->
    <g stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M150 80 C182 118 186 182 174 236 H126 C114 182 118 118 150 80 Z" fill="#FFFFFF" />
      <path d="M126 196 L94 236 L124 236 Z" fill="#FFFFFF" />
      <path d="M174 196 L206 236 L176 236 Z" fill="#FFFFFF" />
      <circle cx="150" cy="154" r="18" />
      <circle cx="150" cy="154" r="10" />
      <path d="M136 244 Q150 286 164 244" />
      <path d="M142 252 Q150 306 158 252" />
      <circle cx="64" cy="134" r="22" fill="#FFFFFF" />
      <ellipse cx="64" cy="134" rx="34" ry="8" transform="rotate(-22 64 134)" />
      <circle cx="242" cy="126" r="18" fill="#FFFFFF" />
      <circle cx="236" cy="122" r="4" />
      <circle cx="248" cy="132" r="3" />
      <path d="M62 288 L66 297 L76 298 L69 304 L71 314 L62 309 L53 314 L55 304 L48 298 L58 297 Z" />
      <path d="M236 270 L240 278 L249 279 L242 285 L244 294 L236 289 L228 294 L230 285 L223 279 L232 278 Z" />
    </g>`,
  'cat-wellness': `
    <!-- Printable Friendly Baby Dinosaur Coloring Art -->
    <g stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M114 114 C114 88 152 84 166 106 C174 118 164 140 156 154 C194 156 226 184 226 228 C226 250 210 264 188 264 H104 C74 264 56 248 48 228 C72 232 88 220 96 202 C104 176 98 142 114 114 Z" fill="#FFFFFF" />
      <circle cx="144" cy="112" r="5" fill="#1E293B" />
      <path d="M150 126 Q160 132 168 124" />
      <circle cx="164" cy="202" r="12" />
      <circle cx="192" cy="222" r="8" />
      <circle cx="132" cy="218" r="10" />
      <rect x="112" y="264" width="24" height="38" rx="8" fill="#FFFFFF" />
      <rect x="166" y="264" width="24" height="38" rx="8" fill="#FFFFFF" />
      <path d="M108 134 L94 128 L104 148" />
      <path d="M102 160 L86 158 L98 176" />
      <path d="M52 308 Q96 296 144 308 T246 308" />
      <path d="M238 118 Q250 96 266 112 Q254 134 238 118 Z" />
    </g>`,
  default: `
    <!-- Printable Rainbow, Palette & Sunshine Coloring Art -->
    <g stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M62 232 A88 88 0 0 1 238 232" />
      <path d="M82 232 A68 68 0 0 1 218 232" />
      <path d="M102 232 A48 48 0 0 1 198 232" />
      <path d="M48 258 C34 258 30 236 48 232 C54 218 76 218 84 232 C98 234 98 258 80 258 Z" fill="#FFFFFF" />
      <path d="M210 258 C196 258 192 236 210 232 C216 218 238 218 246 232 C260 234 260 258 242 258 Z" fill="#FFFFFF" />
      <circle cx="150" cy="112" r="24" fill="#FFFFFF" />
      <circle cx="142" cy="108" r="2.5" fill="#1E293B" />
      <circle cx="158" cy="108" r="2.5" fill="#1E293B" />
      <path d="M142 119 Q150 126 158 119" />
      <path d="M150 74 V82 M150 142 V150 M112 112 H120 M180 112 H188 M124 86 L130 92 M170 132 L176 138 M176 86 L170 92 M130 132 L124 138" />
      <path d="M80 296 L84 305 L94 306 L87 312 L89 322 L80 317 L71 322 L73 312 L66 306 L76 305 Z" />
      <path d="M220 296 L224 305 L234 306 L227 312 L229 322 L220 317 L211 322 L213 312 L206 306 L216 305 Z" />
    </g>`,
};

const SCENE_IMAGE_BY_CATEGORY = {
  'cat-tech': [techCatImg, heroBanner2Img],
  'cat-business': [businessCatImg, kidsDrawingImg],
  'cat-finance': [financeCatImg, heroBanner1Img],
  'cat-growth': [growthCatImg, heroBanner1Img],
  'cat-design': [designCatImg, kidsDrawingImg],
  'cat-exams': [examsCatImg, heroBanner2Img],
  'cat-fiction': [fictionCatImg, heroBanner3Img],
  'cat-wellness': [wellnessCatImg, heroBanner3Img],
};

function generateColoringSampleSvg(book) {
  const artwork = LINE_ART_BY_CATEGORY[book.categoryId] || LINE_ART_BY_CATEGORY.default;
  const categoryLabel = escapeXml((book.category || 'Kids Coloring').toUpperCase().slice(0, 24));
  const subtitle = escapeXml((book.subcategory || 'Printable PDF Activity Page').slice(0, 30));

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
    <rect width="300" height="400" fill="#FFFFFF" />
    <rect x="14" y="14" width="272" height="372" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="6 4" />
    <rect x="26" y="26" width="248" height="34" rx="10" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.5" />
    <text x="150" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#0369A1" letter-spacing="1">COLOR ME! • ${categoryLabel}</text>
    <text x="150" y="54" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.5" font-weight="700" fill="#64748B">Sample Printable Page • ${subtitle}</text>
    ${artwork}
    <line x1="34" y1="342" x2="266" y2="342" stroke="#E2E8F0" stroke-width="1.5" />
    <text x="36" y="362" font-family="Arial, sans-serif" font-size="8.5" font-weight="700" fill="#475569">Page 1 Sample • Crisp A4 Print Outlines</text>
    <text x="264" y="362" text-anchor="end" font-family="Arial, sans-serif" font-size="8" font-weight="800" fill="#0D9488">300 DPI PDF</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function generateInsideSpreadSvg(book) {
  const titleLines = wrapLines(book.title, 26, 2);
  const tocItems = (book.toc && book.toc.length > 0
    ? book.toc
    : [
        { chapter: 'Part 1', title: 'Warm-Up Doodles & Easy Outlines', pages: '1 – 24' },
        { chapter: 'Part 2', title: 'Creative Coloring Adventures', pages: '25 – 68' },
        { chapter: 'Part 3', title: 'Fun Puzzles & Certificate Page', pages: '69 – 96' },
      ]
  ).slice(0, 4);

  const tocNodes = tocItems
    .map((item, idx) => {
      const y = 166 + idx * 44;
      const chapTitle = escapeXml(String(item.title || '').slice(0, 32));
      const chapNum = escapeXml(String(item.chapter || `Section ${idx + 1}`).toUpperCase());
      const chapPages = escapeXml(`p. ${item.pages || `${idx * 20 + 1}`}`);
      return `
        <rect x="26" y="${y}" width="248" height="36" rx="10" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.2" />
        <text x="36" y="${y + 14}" font-family="Arial, sans-serif" font-size="7.5" font-weight="800" fill="#D97706">${chapNum}</text>
        <text x="264" y="${y + 14}" text-anchor="end" font-family="Arial, sans-serif" font-size="7.5" font-weight="700" fill="#64748B">${chapPages}</text>
        <text x="36" y="${y + 28}" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#1E293B">${chapTitle}</text>
      `;
    })
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
    <defs>
      <linearGradient id="paperBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFDF7" />
        <stop offset="100%" stop-color="#FEF3C7" />
      </linearGradient>
    </defs>
    <rect width="300" height="400" fill="url(#paperBg)" />
    <rect x="14" y="14" width="272" height="372" rx="16" fill="#FFFFFF" stroke="#FCD34D" stroke-width="2" />
    <rect x="26" y="26" width="112" height="20" rx="10" fill="#FFE4E6" />
    <text x="82" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="800" fill="#BE123C" letter-spacing="0.6">WHAT'S INSIDE</text>
    <rect x="206" y="26" width="68" height="20" rx="10" fill="#E0F2FE" />
    <text x="240" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="800" fill="#0369A1">${escapeXml(
      `${book.pages || 120} PAGES`
    )}</text>
    ${titleLines
      .map(
        (line, i) =>
          `<text x="26" y="${74 + i * 20}" font-family="Georgia, serif" font-size="14.5" font-weight="700" fill="#0F172A">${escapeXml(
            line
          )}</text>`
      )
      .join('')}
    <text x="26" y="116" font-family="Arial, sans-serif" font-size="9" font-weight="700" fill="#0E7490">Included Activity &amp; Reading Chapters</text>
    <line x1="26" y1="128" x2="274" y2="128" stroke="#FDE68A" stroke-width="1.5" />
    <text x="26" y="150" font-family="Arial, sans-serif" font-size="8.5" font-weight="800" fill="#64748B" letter-spacing="0.8">TABLE OF CONTENTS PREVIEW</text>
    ${tocNodes}
    <rect x="26" y="346" width="248" height="26" rx="13" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.2" />
    <text x="150" y="362" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="800" fill="#047857">${escapeXml(
      `${book.fileFormat || 'PDF'} • Unlimited Home Printing Included`
    )}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function parseVideoEntry(raw, fallbackThumb) {
  const url = typeof raw === 'string' ? raw.trim() : raw?.url?.trim() || '';
  if (!url) return null;

  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    const vid = ytMatch[1];
    return {
      kind: 'embed',
      src: `https://www.youtube.com/embed/${vid}`,
      thumbSrc: `https://img.youtube.com/vi/${vid}/hqdefault.jpg`,
    };
  }

  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      kind: 'embed',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      thumbSrc: fallbackThumb || '',
    };
  }

  return {
    kind: 'video',
    src: url,
    thumbSrc: fallbackThumb || '',
  };
}

/**
 * Returns a deduplicated list of showcase + preview images & videos for EbookDetailsPage.
 */
export function getBookPreviewImages(book) {
  if (!book) return [];

  const sceneCandidates = [
    ...(SCENE_IMAGE_BY_CATEGORY[book.categoryId] || []),
    kidsDrawingImg,
    heroBanner1Img,
    heroBanner2Img,
    heroBanner3Img,
  ].filter((src) => src && src !== book.coverImage);

  const uniqueScenes = Array.from(new Set(sceneCandidates));
  const sceneSrc = uniqueScenes[0] || kidsDrawingImg;
  const sceneSrc2 = uniqueScenes[1] || heroBanner2Img;
  const sceneSrc3 = uniqueScenes[2] || heroBanner3Img;

  const customExtras = Array.isArray(book.previewImages)
    ? book.previewImages
        .filter((src) => typeof src === 'string' && src.trim() && src !== book.coverImage)
        .map((src, idx) => ({
          id: `custom-${idx}`,
          type: 'image',
          src,
          alt: `${book.title} preview ${idx + 2}`,
          label: `Preview ${idx + 2}`,
          shortLabel: `Page ${idx + 2}`,
          isCover: false,
        }))
    : [];

  const customVideos = Array.isArray(book.previewVideos)
    ? book.previewVideos
        .map((v, idx) => {
          const parsed = parseVideoEntry(v, book.coverImage);
          if (!parsed) return null;
          return {
            id: `video-${idx}`,
            type: 'video',
            videoKind: parsed.kind,
            src: parsed.src,
            thumbSrc: parsed.thumbSrc || book.coverImage,
            alt: `${book.title} video preview ${idx + 1}`,
            label: `Video ${idx + 1}`,
            shortLabel: `Video`,
            isCover: false,
          };
        })
        .filter(Boolean)
    : [];

  const baseGallery = [
    {
      id: 'cover',
      type: 'image',
      src: book.coverImage,
      alt: `${book.title} front cover`,
      label: 'Front Cover',
      shortLabel: 'Cover',
      isCover: true,
    },
    ...customExtras,
    ...customVideos,
    {
      id: 'coloring-sample',
      type: 'image',
      src: generateColoringSampleSvg(book),
      alt: `${book.title} printable coloring sheet sample`,
      label: 'Coloring Page',
      shortLabel: 'Coloring',
      isCover: false,
    },
    {
      id: 'inside-spread',
      type: 'image',
      src: generateInsideSpreadSvg(book),
      alt: `${book.title} inside chapters and activity preview`,
      label: 'Inside Pages',
      shortLabel: 'Inside',
      isCover: false,
    },
    {
      id: 'activity-scene',
      type: 'image',
      src: sceneSrc,
      alt: `${book.title} kids creative activity preview`,
      label: 'Preview 4',
      shortLabel: '4',
      isCover: false,
    },
    {
      id: 'activity-scene-2',
      type: 'image',
      src: sceneSrc2,
      alt: `${book.title} printable page preview 5`,
      label: 'Preview 5',
      shortLabel: '5',
      isCover: false,
    },
    {
      id: 'activity-scene-3',
      type: 'image',
      src: sceneSrc3,
      alt: `${book.title} printable page preview 6`,
      label: 'Preview 6',
      shortLabel: '6',
      isCover: false,
    },
  ];

  const seen = new Set();
  return baseGallery.filter((item) => {
    const key = `${item.type}:${item.src}`;
    if (!item.src || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
