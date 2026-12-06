// src/components/Icon.jsx
// A small inline-SVG icon set that replaces the decorative UI emoji. Icons
// inherit the current text color (stroke/fill use currentColor), so they sit
// cleanly in any themed text. Keep them simple, 1.6 stroke, 24-grid.

const paths = {
  lock: '<path d="M7 11V8a5 5 0 0 1 10 0v3" /><rect x="5" y="11" width="14" height="9" rx="2" />',
  sun: '<circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" />',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z" />',
  square: '<rect x="5" y="5" width="14" height="14" rx="2" />',
  sound: '<path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="M16 9a4 4 0 0 1 0 6" />',
  mute: '<path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="M22 9l-6 6M16 9l6 6" />',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4" />',
  check: '<path d="M4 12l5 5L20 6" />',
  up: '<path d="M12 19V5M6 11l6-6 6 6" />',
  down: '<path d="M12 5v14M6 13l6 6 6-6" />',
  cap: '<path d="M2 9l10-4 10 4-10 4Z" /><path d="M6 11v4c0 1.5 2.7 3 6 3s6-1.5 6-3v-4" />',
  book: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5Z" /><path d="M4 19a2 2 0 0 1 2-2h12" />',
  star: '<path d="M12 3l2.6 6 6.4.5-4.9 4.2 1.5 6.3L12 17l-5.6 3 1.5-6.3L3 9.5 9.4 9Z" />',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5" />',
  flame: '<path d="M12 3c1 3-2 4-2 7a2 2 0 1 0 4 0c0-1 1-2 1-2 1 2 2 3 2 5a5 5 0 1 1-10 0c0-4 3-6 5-10Z" />',
  medal: '<circle cx="12" cy="15" r="5" /><path d="M9 10L7 3M15 10l2-7" /><path d="M12 13l.7 1.5 1.6.2-1.2 1.1.3 1.6L12 17l-1.4.5.3-1.6-1.2-1.1 1.6-.2Z" />',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" /><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3" /><path d="M12 13v4M9 20h6M10 20v-3h4v3" />',
  ticket: '<path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1 0 4 2 2 0 0 1-2 2H6a2 2 0 0 1-2-2 2 2 0 0 0 0-4 2 2 0 0 1 0-4Z" /><path d="M14 5v14" stroke-dasharray="2 2" />',
  quill: '<path d="M20 4C9 6 5 13 4 20c5-1 12-3 15-11M9 15l5-5" />',
  clap: '<path d="M6 13l-2 4 4 2 6-3 4-7-3-2-3 4-2-5-3 1 2 5Z" /><path d="M9 4l1 2M13 3l0 2M16 5l-1 2" />',
  filmstrip: '<rect x="4" y="5" width="16" height="14" rx="1.5" /><path d="M4 9h16M4 15h16M8 5v14M16 5v14" />',
}

export default function Icon({ name, size = 16, className = '', strokeWidth = 1.6 }) {
  const d = paths[name]
  if (!d) return null
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
      dangerouslySetInnerHTML={{ __html: d }}
    />
  )
}
