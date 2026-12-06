// src/screens/Challenge.jsx
// T2.2 layout + T2.3 persona + T2.4 two-panel/shortcuts + T3.3 evaluation flow.
// Submit → useEvaluation state machine → real Gemini score (or offline
// fallback) → XP awarded. The console harness is retired.
// T4.1 results + T4.2 auto-continue + T4.3 budget mode (Lesson 8).

import { useEffect, useState } from 'react'
import { useProgress, advanceLesson, setLessonStage } from '../hooks/useProgress'
import { playScoreCue } from '../lib/sound'
import { useEvaluation } from '../hooks/useEvaluation'
import PersonaPicker from '../components/PersonaPicker'
import ScenarioCard from '../components/ScenarioCard'
import PromptInput from '../components/PromptInput'
import InlineHint from '../components/InlineHint'
import ShortcutOverlay from '../components/ShortcutOverlay'
import CurtainLoader from '../components/CurtainLoader'
import ResultsPanel from '../components/ResultsPanel'
import AutoContinue from '../components/AutoContinue'
import DailyCard from '../components/DailyCard'
import GuidedPrompt from '../components/GuidedPrompt'
import AssistedPrompt from '../components/AssistedPrompt'
import Completion from './Completion'
import { SCREENS } from '../lib/screens'

export default function Challenge({ onNavigate }) {
  const {
    persona,
    setPersona,
    currentLesson,
    currentLessonIndex,
    totalLessons,
    isComplete,
    lessonStage,
    soundOn,
  } = useProgress()
  const { status, result, award, submit, reset } = useEvaluation()
  const [prompt, setPrompt] = useState('')
  // "The idea" opens by default on desktop (two-panel, room to spare) but
  // collapsed on mobile, where it otherwise pushes the scenario + prompt box
  // below the fold. Still one tap to expand.
  const [conceptOpen, setConceptOpen] = useState(
    () => typeof window === 'undefined' || window.innerWidth >= 1024
  )
  const [showShortcuts, setShowShortcuts] = useState(false)

  const evaluating = status === 'evaluating'

  // v3-7 — play the score-reveal cue once when a result lands.
  useEffect(() => {
    if (status === 'done' && result) playScoreCue(result.score, soundOn)
  }, [status, result, soundOn])

  // T6.3 — screen-reader announcement when results land. The evaluating
  // phase is already announced by CurtainLoader's role="status"; this
  // region only speaks on completion, so nothing double-announces.
  const announcement =
    status === 'done' && result
      ? `Evaluation complete. ${result.offline ? 'Cue Sense read. ' : ''}Score ${result.score} out of 100. ${award ? `${award.xpGained} XP earned.` : ''}`
      : ''

  // `?` toggles the overlay, Esc closes it — never while typing, and
  // Esc must NOT touch the evaluation state machine (AC: Escape is safe).
  useEffect(() => {
    function onKeyDown(e) {
      const typing = ['TEXTAREA', 'INPUT'].includes(e.target.tagName)
      if (e.key === '?' && !typing) {
        e.preventDefault()
        setShowShortcuts((v) => !v)
      }
      if (e.key === 'Escape') setShowShortcuts(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // All 8 lessons done — hand over to the completion screen
  if (isComplete || !currentLesson) {
    return <Completion onGoToMap={() => onNavigate(SCREENS.MAP)} />
  }

  // ---- The teaching ladder: guided → assisted → solo (assessment). ----
  // Practice stages render once a persona exists (they need its content);
  // each stage hands off to the next, XP stays solo-only, and a skip link
  // keeps the zero-friction promise for confident learners.
  if (persona !== null && lessonStage !== 'solo') {
    const isGuided = lessonStage === 'guided'
    return (
      <div className="space-y-3">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-widest text-faint">
            Lesson {currentLessonIndex + 1} of {totalLessons} ·{' '}
            {currentLesson.title}
          </p>
          <button
            onClick={() => setLessonStage('solo')}
            className="font-mono text-xs text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            skip to assessment →
          </button>
        </div>
        {isGuided ? (
          <GuidedPrompt
            lessonId={currentLesson.id}
            onDone={() => setLessonStage('assisted')}
            flowLabel={`step 1 of 3 · guided warm-up · no XP, just reps`}
          />
        ) : (
          <AssistedPrompt
            lessonId={currentLesson.id}
            onDone={() => setLessonStage('solo')}
            flowLabel={`step 2 of 3 · assisted rehearsal · no XP, just reps`}
          />
        )}
      </div>
    )
  }

  function handleSubmit() {
    if (evaluating) return
    submit(currentLesson, prompt)
  }

  // T4.2 — advance the queue and reset the loop for the next lesson.
  // The score was already persisted on receipt (useEvaluation), so a
  // refresh before pressing Next loses nothing.
  function handleNext() {
    advanceLesson()
    reset()
    setPrompt('')
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 lg:max-w-none lg:grid lg:grid-cols-2 lg:items-start lg:gap-10 lg:space-y-0">

      {/* T6.3 — always-mounted live region for result announcements */}
      <div aria-live="polite" className="sr-only lg:col-span-2">
        {announcement}
      </div>

      {/* First-visit hint on Lesson 1 — replaces the old coach tour with the
          reliable inline-hint pattern. */}
      {persona !== null && currentLessonIndex === 0 && (
        <div className="lg:col-span-2">
          <InlineHint id="challenge-l1">
            Read the scenario and task, then write the prompt you think works
            best. Cue scores it across six dimensions and tells you what to
            sharpen. The clearer and more specific you are, the better.
          </InlineHint>
        </div>
      )}

      {/* First visit only — spans both panels on desktop */}
      {persona === null && (
        <div className="lg:col-span-2 lg:mb-2">
          <PersonaPicker onPick={setPersona} />
        </div>
      )}

      {/* ---- LEFT PANEL: read ---- */}
      <div className="space-y-5">
        <header className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-widest text-faint">
            Lesson {currentLessonIndex + 1} of {totalLessons} · step 3 of 3 ·
            the assessment
          </p>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">
            {currentLesson.title}
          </h1>
        </header>

        {/* v2-10 — today's daily; hidden on mobile so it doesn't push the
            scenario + input below the fold (nice-to-have, not pre-attempt). */}
        {status === 'idle' && (
          <div className="hidden sm:block">
            <DailyCard />
          </div>
        )}

        {/* Plain-language guide — trimmed so the input stays near the top. */}
        {status === 'idle' && (
          <div className="rounded-xl border border-cue-dim bg-cue/5 p-4 text-sm leading-relaxed">
            <p className="text-ink">
              <span className="font-semibold text-cue">The real attempt:</span>{' '}
              Write your best message on your own — the AI scores it out of 100
              and shows you how to improve. This one earns XP.
            </p>
          </div>
        )}

        <section className="rounded-xl border border-line bg-surface">
          <button
            onClick={() => setConceptOpen((v) => !v)}
            aria-expanded={conceptOpen}
            className="flex w-full items-center justify-between rounded-xl p-4 text-left sm:px-5"
          >
            <span className="text-xs uppercase tracking-widest text-faint">
              The idea
            </span>
            <span className="font-mono text-xs text-muted" aria-hidden="true">
              {conceptOpen ? '−' : '+'}
            </span>
          </button>
          {conceptOpen && (
            <p className="max-w-[65ch] px-4 pb-4 leading-relaxed text-muted sm:px-5">
              {currentLesson.concept}
            </p>
          )}
        </section>

        <div>
          <ScenarioCard
            scenario={currentLesson.scenario}
            task={currentLesson.task}
            hints={currentLesson.hints}
            aiResponse={currentLesson.aiResponse}
          />
        </div>
      </div>

      {/* ---- RIGHT PANEL: type (sticky under the top bar on desktop) ---- */}
      <div className="mt-5 space-y-4 lg:sticky lg:top-20 lg:mt-0 lg:self-start">

        {/* T4.3 — budget shown prominently BEFORE typing (Lesson 8 only) */}
        {currentLesson.tokenBudget != null && (
          <div className="flex items-center gap-3 rounded-xl border border-cue-dim bg-cue/5 px-4 py-3">
            <span className="font-display text-xl font-bold text-cue">
              {currentLesson.tokenBudget}
            </span>
            <p className="text-sm leading-snug text-muted">
              <span className="text-ink">token budget.</span> Every word
              costs — say it once, cut the filler.
            </p>
          </div>
        )}

        <div>
          <PromptInput
            value={prompt}
            onChange={setPrompt}
            onSubmit={handleSubmit}
            tokenBudget={currentLesson.tokenBudget}
            disabled={evaluating}
          />
        </div>

        {evaluating && <CurtainLoader />}

        {status === 'done' && (
          <>
            <ResultsPanel result={result} award={award} takeaway={currentLesson.takeaway} />
            <AutoContinue
              onNext={handleNext}
              isLast={currentLessonIndex === totalLessons - 1}
            />
          </>
        )}

        {status === 'error' && (
          <p className="font-mono text-sm text-over">
            Something went wrong — try submitting again.
          </p>
        )}

        <p className="hidden text-right font-mono text-xs text-faint lg:block">
          press ? for shortcuts
        </p>
      </div>

      {showShortcuts && <ShortcutOverlay onClose={() => setShowShortcuts(false)} />}
    </div>
  )
}