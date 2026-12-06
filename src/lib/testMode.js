// src/lib/testMode.js
// Test Mode: a session-only switch that REMOVES the XP gates so everything
// (light theme, the Encore, any level-locked feature) is reachable for
// testing — exactly as it would be for a user who had legitimately unlocked
// it all. Unlike God Mode, it changes NOTHING else: real XP, level, name,
// theme, streak and progress are all untouched and keep showing the real,
// earned values. No synthetic state, no alternate palette.
//
// Session-only: lives in memory, never written to localStorage, gone on
// refresh. Turned on from Settings with the Qu$@1 password.

const PASSWORD = 'Qu$@1'
let active = false
const listeners = new Set()

export function isTestMode() {
  return active
}

export function subscribeTestMode(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

function emit() {
  listeners.forEach((l) => l())
}

/** Turn Test Mode on only if the password matches. Returns whether it did. */
export function tryEnterTestMode(password) {
  if (password === PASSWORD) {
    if (!active) {
      active = true
      emit()
    }
    return true
  }
  return false
}

export function exitTestMode() {
  if (active) {
    active = false
    emit()
  }
}
