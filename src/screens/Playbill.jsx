// src/screens/Playbill.jsx
// v2-13 — The sticker grid. Earned stickers glow amber with their date;
// unearned sit greyed with the how-to — visible goals beat hidden ones
// (the Encore-lock philosophy, applied eight times).

import { useState } from 'react'
import InlineHint from '../components/InlineHint'
import { loadState, loadAttempts } from '../lib/storage'
import { godAttempts } from '../lib/godMode'
import { syncPlaybill } from '../lib/achievements'
import { sharePlaybillCard, shareSingleAchievement } from '../lib/playbillCard'
import Icon from '../components/Icon'

export default function Playbill() {
  const playbill = syncPlaybill({
    state: loadState(),
    attempts: godAttempts() ?? loadAttempts(), // v2-20c — synthetic in God Mode
  })
  const earnedCount = playbill.filter((a) => a.earned).length
  const [sharing, setSharing] = useState(false)

  async function share() {
    setSharing(true)
    try {
      await sharePlaybillCard({
        achievements: playbill,
        name: loadState().name ?? null,
      })
    } finally {
      setSharing(false)
    }
  }

  return (
    <div className="space-y-4">
      <InlineHint id="playbill">
        Your achievement wall. Earn stickers by hitting milestones, then share the card once you've collected a few.
      </InlineHint>
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs text-faint">
          {earnedCount} of {playbill.length} stickers earned
        </p>
        <button
          onClick={share}
          disabled={sharing || earnedCount === 0}
          className="rounded-lg border border-cue-dim px-3 py-1.5 text-xs text-cue transition-colors hover:bg-cue/10 disabled:opacity-50"
        >
          {sharing ? 'Preparing…' : '↗ Share'}
        </button>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {playbill.map((a, i) => (
          <li
            key={a.id}
            style={a.earned ? { '--stamp-i': i } : undefined}
            className={`rounded-xl border p-3 text-center transition-colors ${
              a.earned
                ? 'cue-stamp border-cue-dim bg-cue/5'
                : 'border-line bg-surface opacity-60'
            }`}
          >
            <p
              className={a.earned ? 'text-cue' : 'text-faint'}
              aria-hidden="true"
            >
              <Icon name={a.sticker} size={30} />
            </p>
            <p
              className={`mt-1 font-display text-sm font-semibold ${
                a.earned ? 'text-cue' : 'text-muted'
              }`}
            >
              {a.title}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-muted">
              {a.description}
            </p>
            <p className="mt-1 font-mono text-[10px] text-faint">
              {a.earned
                ? `earned ${new Date(a.earnedAt).toLocaleDateString()}`
                : 'not yet'}
            </p>
            {a.earned && (
              <button
                type="button"
                onClick={() =>
                  shareSingleAchievement({
                    achievement: a,
                    name: loadState().name ?? null,
                  })
                }
                className="mt-2 inline-flex items-center gap-1 rounded-md border border-cue-dim/60 px-2 py-1 font-mono text-[10px] text-cue transition-colors hover:bg-cue/10"
              >
                ↗ share
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}