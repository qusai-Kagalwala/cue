// src/screens/Settings.jsx
// T5.2 — Persona switcher, theme note (dark-only MVP), reset with confirm.
// Reset wipes storage → persona becomes null → landing on the Challenge
// shows the Lesson 1 persona picker again (the T2.3 flow, replayed).

import { useState } from 'react'
import { useProgress } from '../hooks/useProgress'
import { PERSONAS } from '../data/lessons'
import { AVATARS, DEFAULT_AVATAR, avatarSvg } from '../lib/avatars'
import { SCREENS } from '../lib/screens'
import ConfirmDialog from '../components/ConfirmDialog'
import Icon from '../components/Icon'
import { downloadExport, validateImport, applyImport } from '../lib/portability'

export default function Settings({ onNavigate }) {
  const { persona, setPersona, avatar, setAvatar, resetProgress, level, theme, setTheme, soundOn, setSound, doodlesOn, setDoodles, testMode, enableTestMode, disableTestMode } = useProgress()
  const [confirming, setConfirming] = useState(false)
  const [importError, setImportError] = useState(null)
  const [importReady, setImportReady] = useState(null) // validated file waiting for confirm
  const [testPw, setTestPw] = useState('')
  const [testPwError, setTestPwError] = useState(false)
  const themeUnlocked = level >= 3 || testMode

  // v2-14 — read the chosen file, validate, stage for confirmation
  function handleImportFile(e) {
    setImportError(null)
    const file = e.target.files?.[0]
    e.target.value = '' // same file can be re-picked after an error
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      let parsed
      try {
        parsed = JSON.parse(reader.result)
      } catch {
        setImportError("That file isn't valid JSON.")
        return
      }
      const verdict = validateImport(parsed)
      if (!verdict.ok) {
        setImportError(verdict.error)
        return
      }
      setImportReady(parsed) // → ConfirmDialog takes it from here
    }
    reader.onerror = () => setImportError('Could not read the file.')
    reader.readAsText(file)
  }

  function confirmImport() {
    if (importReady && applyImport(importReady)) {
      window.location.reload() // store re-initialises from storage on boot
    } else {
      setImportError('Import failed while writing — nothing was changed.')
      setImportReady(null)
    }
  }

  function handleReset() {
    resetProgress()
    setConfirming(false)
    onNavigate(SCREENS.CHALLENGE) // → Lesson 1 + persona picker (AC)
  }

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <header className="space-y-1">
        <p className="font-mono text-xs uppercase tracking-widest text-faint">
          Preferences
        </p>
        <h1 className="font-display text-2xl font-semibold sm:text-3xl">
          Settings
        </h1>
      </header>

      {/* Persona */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display font-semibold">Your stage face</h2>
          <p className="text-sm text-muted">
            Pick a display picture — it appears on your share card and
            certificate. Purely for fun.
          </p>
        </div>
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
          {AVATARS.map((a) => {
            const active = (avatar ?? DEFAULT_AVATAR) === a.id
            return (
              <button
                key={a.id}
                onClick={() => setAvatar(a.id)}
                aria-pressed={active}
                title={a.label}
                className={`flex aspect-square items-center justify-center rounded-xl border p-1 transition-colors ${
                  active
                    ? 'border-cue bg-cue/10'
                    : 'border-line bg-raised hover:border-cue-dim'
                }`}
                dangerouslySetInnerHTML={{ __html: avatarSvg(a.id, 44) }}
              />
            )
          })}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="font-display font-semibold">Persona</h2>
          <p className="text-sm text-muted">
            Scenarios and examples are framed for your world. Switch anytime —
            it applies from your next lesson.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {PERSONAS.map((p) => {
            const active = persona === p.id
            return (
              <button
                key={p.id}
                onClick={() => setPersona(p.id)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  active
                    ? 'border-cue bg-cue/10 text-cue'
                    : 'border-line bg-raised text-ink hover:border-cue-dim hover:text-cue'
                }`}
              >
                {p.label}
              </button>
            )
          })}
        </div>
        {persona === null && (
          <p className="font-mono text-xs text-faint">
            none chosen yet — lessons currently use the everyday framing
          </p>
        )}
      </section>

      {/* v2-15 — Theme: light is the Level 3 unlock */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display font-semibold">Theme</h2>
          <p className="text-sm text-muted">
            {themeUnlocked
              ? 'House lights up or down — your call.'
              : 'The light theme unlocks at Level 3. Dark suits the stage until then.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ['dark', 'Dark', 'moon', true],
            ['light', 'Light', 'sun', themeUnlocked],
          ].map(([id, label, icon, unlocked]) => {
            const active = theme === id
            return (
              <button
                key={id}
                onClick={() => unlocked && setTheme(id)}
                disabled={!unlocked}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  active
                    ? 'border-cue bg-cue/10 text-cue'
                    : unlocked
                      ? 'border-line bg-raised text-ink hover:border-cue-dim hover:text-cue'
                      : 'cursor-not-allowed border-line bg-surface text-faint'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Icon name={unlocked ? icon : 'lock'} />
                  {unlocked ? label : `${label} · Lv 3`}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* v3-7 — sound cues */}
      <section className="space-y-2">
        <div>
          <h2 className="font-display font-semibold">Sound</h2>
          <p className="text-sm text-muted">
            A soft cue when your score lands — brighter for stronger prompts.
            Off by default, in case you're somewhere quiet.
          </p>
        </div>
        <button
          onClick={() => setSound(!soundOn)}
          aria-pressed={soundOn}
          className={`rounded-full border px-4 py-2 text-sm transition-colors ${
            soundOn
              ? 'border-cue bg-cue/10 text-cue'
              : 'border-line bg-raised text-ink hover:border-cue-dim hover:text-cue'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Icon name={soundOn ? 'sound' : 'mute'} /> {soundOn ? 'Sound on' : 'Sound off'}
          </span>
        </button>
      </section>

      {/* v6.2 — per-stage background doodles */}
      <section className="space-y-2">
        <div>
          <h2 className="font-display font-semibold">Background doodles</h2>
          <p className="text-sm text-muted">
            A faint motif behind each stage — brackets for Code, a waveform for
            Audio, and so on. Turn it off for a plain background.
          </p>
        </div>
        <button
          onClick={() => setDoodles(!doodlesOn)}
          aria-pressed={doodlesOn}
          className={`rounded-full border px-4 py-2 text-sm transition-colors ${
            doodlesOn
              ? 'border-cue bg-cue/10 text-cue'
              : 'border-line bg-raised text-ink hover:border-cue-dim hover:text-cue'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Icon name={doodlesOn ? 'sparkle' : 'square'} /> {doodlesOn ? 'Doodles on' : 'Doodles off'}
          </span>
        </button>
      </section>

      {/* Danger zone */}
      {/* v2-18 — The Programme */}
      <section className="space-y-2">
        <div>
          <h2 className="font-display font-semibold">About Cue</h2>
          <p className="text-sm text-muted">
            New here, or showing someone around? The Programme is the full
            guide — every feature, where to find it, how to use it.
          </p>
        </div>
        <button
          onClick={() => onNavigate(SCREENS.PROGRAMME)}
          className="rounded-lg border border-cue-dim px-5 py-2 text-sm text-cue transition-colors hover:bg-cue/10"
        >
          <span className="inline-flex items-center gap-1.5"><Icon name="book" /> Open the Programme</span>
        </button>
      </section>

      {/* v2-14 — Your data: export / import */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display font-semibold">Your data</h2>
          <p className="text-sm text-muted">
            Everything lives on this device. Download it as one file to back
            up or move to another browser — progress, history, library, and
            stickers all included.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={downloadExport}
            className="rounded-lg border border-cue-dim px-5 py-2 text-sm text-cue transition-colors hover:bg-cue/10"
          >
            <span className="inline-flex items-center gap-1.5"><Icon name="down" /> Export my data</span>
          </button>
          <label className="cursor-pointer rounded-lg border border-line px-5 py-2 text-sm text-muted transition-colors hover:border-cue-dim hover:text-cue">
            <span className="inline-flex items-center gap-1.5"><Icon name="up" /> Import from file</span>
            <input
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </label>
        </div>
        {importError && (
          <p className="font-mono text-xs text-over" role="alert">
            {importError}
          </p>
        )}
      </section>

      {/* Test mode — password-gated. Lifts the XP gates (light theme, the
          Encore, any level-locked feature) so everything is reachable for
          testing, WITHOUT changing real XP, level or theme. Session-only. */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display font-semibold">Test mode</h2>
          <p className="text-sm text-muted">
            {testMode
              ? 'On — every XP-locked feature is open for testing. Your real XP, level and progress are unchanged. Turns off on refresh.'
              : 'Enter the access code to unlock everything for testing, without changing your real progress.'}
          </p>
        </div>
        {testMode ? (
          <button
            onClick={() => {
              disableTestMode()
              setTestPw('')
            }}
            className="rounded-full border border-cue bg-cue/10 px-4 py-2 text-sm text-cue transition-colors hover:bg-cue/20"
          >
            <span className="inline-flex items-center gap-1.5"><Icon name="check" /> Test mode on — turn off</span>
          </button>
        ) : (
          <form
            className="flex flex-wrap items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              const ok = enableTestMode(testPw)
              setTestPwError(!ok)
              if (ok) setTestPw('')
            }}
          >
            <input
              type="password"
              value={testPw}
              onChange={(e) => {
                setTestPw(e.target.value)
                setTestPwError(false)
              }}
              placeholder="access code"
              aria-label="Test mode access code"
              className="min-w-0 flex-1 rounded-lg border border-line bg-raised px-3 py-2 text-sm text-ink placeholder:text-faint focus:border-cue focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg border border-line bg-raised px-4 py-2 text-sm text-ink transition-colors hover:border-cue-dim hover:text-cue"
            >
              Unlock
            </button>
            {testPwError && (
              <p className="w-full text-xs text-over">That code didn't match.</p>
            )}
          </form>
        )}
      </section>

      <section className="space-y-3 rounded-xl border border-over/30 p-4">
        <div>
          <h2 className="font-display font-semibold text-over">
            Reset progress
          </h2>
          <p className="text-sm text-muted">
            Wipes XP, levels, streak, scores, and persona. There's no undo —
            progress lives only on this device.
          </p>
        </div>
        <button
          onClick={() => setConfirming(true)}
          className="rounded-lg border border-over/50 px-4 py-2 text-sm text-over transition-colors hover:bg-over/10"
        >
          Reset everything
        </button>
      </section>

      {importReady && (
        <ConfirmDialog
          title="Replace everything with this file?"
          body="Your current progress on this device will be overwritten by the imported file. This cannot be undone."
          confirmLabel="Import & replace"
          onConfirm={confirmImport}
          onCancel={() => setImportReady(null)}
        />
      )}

      {confirming && (
        <ConfirmDialog
          title="Reset all progress?"
          body="XP, levels, streak, best scores, and your persona choice will be permanently wiped from this device."
          confirmLabel="Yes, reset"
          onConfirm={handleReset}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  )
}