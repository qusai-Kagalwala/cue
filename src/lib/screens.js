// src/lib/screens.js
// Screen identifiers for state-based routing.
// Lives in lib/ so component files export only components (Fast Refresh rule).

export const SCREENS = {
  CHALLENGE: 'challenge',
  MAP: 'map',
  SANDBOX: 'sandbox',
  GUIDED: 'guided',
  ASSISTED: 'assisted',
  ENCORE: 'encore',
  LIBRARY: 'library',
  PROGRESS: 'progress',
  PROGRAMME: 'programme',
  SETTINGS: 'settings',
  STUDIO: 'studio',
  COMPLETION: 'completion',
}

// v2-3a — Opening Act beat order (the product spec; v2-3b/3c import this)
// v8 UX — the default open is deliberately short (title → name → curtain),
// so a new user is writing their first prompt in ~10 seconds, honouring the
// zero-friction promise on the landing. The richer beats (audition, why,
// persona, stage) still exist as components and are reachable via the full
// tour (FULL_BEATS); persona falls back to the in-challenge PersonaPicker when
// skipped, and a missing audition attempt is handled downstream, so dropping
// them from the default path breaks nothing.
export const BEATS = ['title', 'name', 'curtain']

// The complete first-run sequence, kept for an optional "take the full tour".
export const FULL_BEATS = ['title', 'name', 'audition', 'why', 'persona', 'stage', 'curtain']