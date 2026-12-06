// src/lib/avatars.js
// v8 — DP characters, redrawn richer: brighter per-character palettes, larger
// expressive faces with soft shading, crisper props with highlights, and a warm
// lifted disc so the figure reads clearly instead of sinking into near-black.
// Same 12 ids/labels and the same exported function names (avatarSvg,
// avatarDataUrl, avatarFor, AVATARS, DEFAULT_AVATAR) so every call site is
// unchanged. Vector art → crisp at any size, zero image assets.

const A = '#f5b942'   // amber accent
const B = '#ffd271'   // bright amber
const I = '#f3ede2'   // off-white
const S = '#f0cda0'   // skin (lifted)
const SH = '#d8ad7c'  // skin shadow
const K = '#241a0e'   // outline (warm dark, softer than pure black)

// Face: larger, with a soft chin shadow + simple warm eyes + a hint of brow.
const face = (cx, cy, r = 11) =>
  `<circle cx="${cx}" cy="${cy + r * 0.55}" r="${r}" fill="${SH}"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${S}"/>` +
  `<circle cx="${cx - r * 0.38}" cy="${cy - 1}" r="1.5" fill="${K}"/>` +
  `<circle cx="${cx + r * 0.38}" cy="${cy - 1}" r="1.5" fill="${K}"/>`

const star = (cx, cy, sz, fill) => {
  const p = (a, r) => `${cx + Math.cos(a) * r * sz},${cy + Math.sin(a) * r * sz}`
  let d = 'M'
  for (let i = 0; i < 5; i++) {
    const o = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    const inn = o + Math.PI / 5
    d += p(o, 1) + ' L' + p(inn, 0.42) + ' L'
  }
  return `<path d="${d.slice(0, -2)}Z" fill="${fill}"/>`
}

// A shaded body: a base path plus a lighter left-side highlight for volume.
const body = (base, light) =>
  `<path d="M30 88 Q32 58 50 55 Q68 58 70 88 Z" fill="${base}" stroke="${K}" stroke-width="1.6"/>` +
  `<path d="M30 88 Q32 58 50 55 L50 88 Z" fill="${light}" opacity="0.55"/>`

export const AVATARS = [
  {
    id: 'wizard', label: 'The Wizard',
    art: `
      ${body('#5b4b8a', '#7b68b0')}
      ${star(44, 74, 3.2, '#cdb8ff')}
      ${face(50, 46)}
      <path d="M42 50 Q50 70 58 50 Q54 60 50 60 Q46 60 42 50 Z" fill="${I}"/>
      <path d="M34 40 L50 8 L66 40 Z" fill="#4a3c78" stroke="${K}" stroke-width="1.6"/>
      <path d="M31 40 L69 40 L66 45 L34 45 Z" fill="#5b4b8a" stroke="${K}" stroke-width="1.6"/>
      ${star(50, 24, 3.6, B)}
      <circle cx="71" cy="66" r="7" fill="${B}"/>
      <circle cx="71" cy="66" r="7" fill="none" stroke="#fff6dd" stroke-width="1" opacity="0.7"/>
      <circle cx="71" cy="66" r="11" fill="none" stroke="${A}" stroke-width="1" opacity="0.35"/>`,
  },
  {
    id: 'jester', label: 'The Jester',
    art: `
      <path d="M30 88 Q32 58 50 55 Q68 58 70 88 Z" fill="#c1443f" stroke="${K}" stroke-width="1.6"/>
      <path d="M50 55 L50 88 Q60 88 70 88 Q68 58 50 55Z" fill="#2f8f78"/>
      ${face(50, 47)}
      <path d="M45 53 Q50 57 55 53" stroke="${K}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M40 40 Q38 28 30 26 Q37 33 40 41Z" fill="#c1443f" stroke="${K}" stroke-width="1.2"/>
      <path d="M60 40 Q62 28 70 26 Q63 33 60 41Z" fill="#2f8f78" stroke="${K}" stroke-width="1.2"/>
      <path d="M41 41 Q50 31 59 41 Q50 44 41 41Z" fill="#e0a92e" stroke="${K}" stroke-width="1.2"/>
      <circle cx="30" cy="26" r="2.8" fill="${B}"/><circle cx="70" cy="26" r="2.8" fill="${B}"/>
      <circle cx="50" cy="62" r="2.2" fill="${B}"/>`,
  },
  {
    id: 'monarch', label: 'The Monarch',
    art: `
      ${body('#8a2f4e', '#b04a6c')}
      <path d="M46 56 L44 88 L56 88 L54 56Z" fill="#d94f78" opacity="0.6"/>
      ${face(50, 45)}
      <path d="M44 50 Q50 55 56 50 Q50 54 44 50Z" fill="${I}"/>
      <path d="M36 34 L39 18 L46 30 L50 14 L54 30 L61 18 L64 34 Z" fill="${A}" stroke="${K}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M36 34 L64 34 L62 39 L38 39Z" fill="#d9a21e" stroke="${K}" stroke-width="1.2"/>
      <circle cx="50" cy="16" r="2.2" fill="#ff5d6c"/>
      <circle cx="39" cy="20" r="1.6" fill="#5dd6ff"/><circle cx="61" cy="20" r="1.6" fill="#5dd6ff"/>`,
  },
  {
    id: 'bard', label: 'The Bard',
    art: `
      ${body('#2f6f52', '#4a9070')}
      ${face(45, 46)}
      <path d="M35 40 Q37 30 45 30 Q53 30 54 42 Q49 37 43 37 Q39 37 35 45Z" fill="#6b4a2a" stroke="${K}" stroke-width="1"/>
      <ellipse cx="62" cy="64" rx="10" ry="11" fill="#c8862e" stroke="${K}" stroke-width="1.5"/>
      <ellipse cx="62" cy="64" rx="10" ry="11" fill="none" stroke="#f0c270" stroke-width="1" opacity="0.6"/>
      <circle cx="62" cy="64" r="3" fill="${K}"/>
      <path d="M64 55 L74 38" stroke="#6b4a2a" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M60 56 L70 39 M63 58 L73 41" stroke="${I}" stroke-width="0.7" opacity="0.8"/>`,
  },
  {
    id: 'playwright', label: 'The Playwright',
    art: `
      ${body('#3a5a8a', '#577fb5')}
      <rect x="39" y="60" width="22" height="20" rx="2" fill="${I}" stroke="${K}" stroke-width="1.1"/>
      <path d="M43 65 h14 M43 70 h14 M43 75 h9" stroke="#9a8f7e" stroke-width="1"/>
      ${face(50, 45)}
      <path d="M39 41 Q41 32 50 32 Q59 32 61 41 Q55 37 50 37 Q45 37 39 43Z" fill="#3a2a1a" stroke="${K}" stroke-width="0.8"/>
      <path d="M64 58 Q72 42 77 37 Q73 38 70 41 Q61 51 61 61Z" fill="${A}" stroke="${K}" stroke-width="1"/>
      <path d="M77 37 L74 40" stroke="${K}" stroke-width="1"/>`,
  },
  {
    id: 'diva', label: 'The Diva',
    art: `
      ${body('#a8324f', '#cf4d70')}
      ${star(44, 74, 3, B)}
      <path d="M34 46 Q30 28 50 25 Q70 28 66 46 Q64 62 60 66 L62 46 Q60 33 50 33 Q40 33 38 46 L40 66 Q36 62 34 46Z" fill="#2a1a14" stroke="${K}" stroke-width="1"/>
      ${face(50, 44)}
      <path d="M45 50 Q50 54 55 50" stroke="#c1443f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <circle cx="70" cy="60" r="4.5" fill="#2a2420" stroke="${A}" stroke-width="1.4"/>
      <path d="M70 64 L70 74" stroke="#8a6a3a" stroke-width="2.4" stroke-linecap="round"/>`,
  },
  {
    id: 'knight', label: 'The Knight',
    art: `
      ${body('#7d828c', '#a7acb6')}
      <path d="M42 58 L50 65 L58 58" stroke="#c7ccd6" stroke-width="1.6" fill="none"/>
      <path d="M39 44 Q39 30 50 30 Q61 30 61 44 L61 52 Q50 57 39 52 Z" fill="#aab0bc" stroke="${K}" stroke-width="1.4"/>
      <path d="M39 44 Q39 30 50 30 L50 55 Q44 54 39 52Z" fill="#c7ccd6" opacity="0.5"/>
      <rect x="47" y="36" width="6" height="16" rx="1" fill="#2a2e36"/>
      <path d="M39 41 L61 41" stroke="#555b66" stroke-width="1.4"/>
      <path d="M50 29 L50 21 L55 24Z" fill="#c1443f"/>
      <path d="M66 56 L76 46 M76 46 L72 45 M76 46 L75 50" stroke="#c7ccd6" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    id: 'sage', label: 'The Sage',
    art: `
      ${body('#4a6d7a', '#6d93a0')}
      ${face(50, 45)}
      <path d="M39 48 Q50 82 61 48 Q56 66 50 66 Q44 66 39 48Z" fill="${I}"/>
      <path d="M39 41 Q41 32 50 32 Q59 32 61 41 Q55 37 50 37 Q45 37 39 43Z" fill="${I}" opacity="0.9"/>
      <path d="M43 47 Q46 44 49 47 M51 47 Q54 44 57 47" stroke="${K}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
      <path d="M66 38 Q73 44 70 54" stroke="#6b4a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="71" cy="56" r="3.2" fill="${B}"/>
      <circle cx="71" cy="56" r="5" fill="none" stroke="${A}" stroke-width="0.8" opacity="0.5"/>`,
  },
  {
    id: 'hero', label: 'The Hero',
    art: `
      <path d="M50 56 Q38 60 32 78 L37 80 Q42 66 50 61Z" fill="#b23a3a"/>
      <path d="M50 56 Q62 60 68 78 L63 80 Q58 66 50 61Z" fill="#8f2e2e"/>
      ${body('#2f5aa0', '#4f7cc8')}
      ${star(50, 70, 4.5, B)}
      ${face(50, 45)}
      <path d="M39 44 Q39 38 50 38 Q61 38 61 44 L57 44 Q53 41 50 41 Q47 41 43 44Z" fill="${A}"/>
      <path d="M39 42 Q41 31 50 31 Q59 31 61 42 Q55 37 50 37 Q45 37 39 43Z" fill="#2a1a10"/>`,
  },
  {
    id: 'director', label: 'The Director',
    art: `
      ${body('#444a52', '#656c76')}
      ${face(47, 46)}
      <path d="M38 41 Q40 32 48 32 Q56 32 57 42 Q51 37 47 37 Q43 37 38 44Z" fill="#2a2420" stroke="${K}" stroke-width="0.8"/>
      <rect x="58" y="47" width="17" height="12" rx="2" fill="#2a2e36" stroke="${A}" stroke-width="1.1"/>
      <path d="M75 49 L82 46 L82 60 L75 57 Z" fill="#2a2e36" stroke="${A}" stroke-width="1.1"/>
      <circle cx="62" cy="53" r="2.4" fill="${B}"/>
      <path d="M40 64 L47 59 M40 59 L47 64" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/>`,
  },
  {
    id: 'detective', label: 'The Detective',
    art: `
      ${body('#6b5a3f', '#8d7954')}
      <path d="M43 58 L52 58 L49 72 L46 72Z" fill="${I}" opacity="0.7"/>
      ${face(47, 47)}
      <path d="M36 40 Q36 33 47 33 Q58 33 58 40 L58 43 L36 43Z" fill="#5a4a32" stroke="${K}" stroke-width="1"/>
      <path d="M33 43 L61 43" stroke="#3a2f1e" stroke-width="1.6"/>
      <circle cx="68" cy="60" r="6.5" fill="#1a2630" fill-opacity="0.35" stroke="${A}" stroke-width="2"/>
      <path d="M72 65 L79 72" stroke="#6b4a2a" stroke-width="2.6" stroke-linecap="round"/>`,
  },
  {
    id: 'star', label: 'The Star',
    art: `
      ${body('#b5892a', '#e0ad3e')}
      ${face(50, 45)}
      <path d="M38 41 Q40 30 50 30 Q60 30 62 41 Q55 36 50 36 Q45 36 38 42Z" fill="${A}"/>
      <path d="M44 50 Q50 55 56 50" stroke="#c1443f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      ${star(28, 32, 5, B)}
      ${star(74, 40, 4, A)}
      ${star(70, 70, 3.4, B)}`,
  },
]

export const DEFAULT_AVATAR = 'wizard'

export function avatarFor(id) {
  return AVATARS.find((a) => a.id === id) ?? AVATARS.find((a) => a.id === DEFAULT_AVATAR)
}

export function avatarSvg(id, size = 96) {
  const a = avatarFor(id)
  // Warm, lifted disc so the character reads clearly (the old near-black disc
  // was the main reason the avatars looked cheap).
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${a.label}"><defs><radialGradient id="d-${a.id}" cx="50%" cy="32%" r="78%"><stop offset="0%" stop-color="#4a3c24"/><stop offset="60%" stop-color="#342a19"/><stop offset="100%" stop-color="#211a10"/></radialGradient></defs><circle cx="50" cy="50" r="48" fill="url(#d-${a.id})" stroke="#9a7a3a" stroke-width="2"/>${a.art}</svg>`
}

export function avatarDataUrl(id, size = 96) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(avatarSvg(id, size))}`
}
