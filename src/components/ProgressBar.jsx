import React from 'react';

export default function ProgressBar({ value = 0, max = 10, label }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div className="w-full">
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-semibold tracking-wider text-parchment-muted">{label}</span>
          <span className="font-semibold text-antique-gold-light">{pct}%</span>
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full border border-antique-gold/25 bg-mystery-bg">
        <div
          className="h-full rounded-full bg-gradient-to-r from-antique-gold-dark via-antique-gold to-antique-gold-light transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
