import React from 'react';
import { CheckCircle2, Circle, Lightbulb, Sparkles } from 'lucide-react';
import ProgressBar from './ProgressBar';

export default function ObjectList({
  objects = [],
  foundIds = new Set(),
  hintedId = null,
  activeHintClue = '',
  hintsRemaining = 0,
  maxHints = 3,
  onUseHint,
}) {
  const foundCount = foundIds.size;
  const totalCount = objects.length;

  return (
    <aside className="flex flex-col rounded-xl border border-antique-gold/25 bg-mystery-card/95 p-4 shadow-noir">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-antique-gold">OBJECTS TO FIND</h2>
          <p className="mt-0.5 text-xs font-semibold text-parchment-muted">
            {foundCount} / {totalCount} OBJECTS FOUND
          </p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-antique-gold/30 bg-antique-gold/10 text-antique-gold">
          <Sparkles className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-3">
        <ProgressBar value={foundCount} max={totalCount} />
      </div>

      {/* Hint trigger & active clue */}
      <div className="mt-4">
        <button
          type="button"
          onClick={onUseHint}
          disabled={hintsRemaining <= 0 || foundCount >= totalCount}
          className="flex w-full items-center justify-between rounded-lg border border-antique-gold/40 bg-antique-gold/15 px-3.5 py-2.5 text-xs font-semibold text-antique-gold-light transition hover:bg-antique-gold/25 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-antique-gold" />
            Use Hint (-100 pts)
          </span>
          <span className="rounded bg-mystery-bg/80 px-2 py-0.5 text-[11px] text-antique-gold">
            {hintsRemaining}/{maxHints} left
          </span>
        </button>

        {activeHintClue && (
          <div className="mt-2.5 rounded-lg border border-antique-gold/35 bg-antique-gold/10 px-3 py-2 text-xs text-antique-gold-light">
            <span className="font-semibold">Clue:</span> {activeHintClue}
          </div>
        )}
      </div>

      {/* Object checklist */}
      <ul className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
        {objects.map((obj) => {
          const isFound = foundIds.has(obj.id);
          const isHinted = hintedId === obj.id && !isFound;
          return (
            <li
              key={obj.id}
              className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition sm:text-sm ${
                isFound
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-parchment-muted'
                  : isHinted
                  ? 'border-antique-gold bg-antique-gold/15 text-antique-gold-light shadow-gold-sm'
                  : 'border-white/10 bg-mystery-navy/70 text-parchment'
              }`}
            >
              {isFound ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <Circle className={`h-4 w-4 shrink-0 ${isHinted ? 'text-antique-gold' : 'text-parchment-muted/60'}`} />
              )}
              <span className={isFound ? 'line-through opacity-70' : 'font-medium'}>{obj.name}</span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
