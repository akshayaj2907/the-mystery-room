import React from 'react';

/**
 * Shared interactive SVG wrapper for hidden objects inside a room scene.
 * Renders the object's artwork plus a generous invisible hit circle centered at (obj.x, obj.y).
 */
export function HiddenObject({ obj, isFound, isHinted, onFind, children }) {
  const handleClick = (e) => {
    e.stopPropagation();
    if (isFound) return;
    onFind(obj, e);
  };

  return (
    <g
      data-object-id={obj.id}
      onClick={handleClick}
      className={isFound ? 'hidden-object-found' : 'hidden-object-group'}
      role="button"
      aria-label={isFound ? `${obj.name} (Found)` : `Find ${obj.name}`}
      tabIndex={isFound ? -1 : 0}
      onKeyDown={(e) => {
        if (!isFound && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          e.stopPropagation();
          onFind(obj, e);
        }
      }}
    >
      {/* Generous invisible hitbox ensures crisp mouse & mobile touch targeting */}
      <circle cx={obj.x} cy={obj.y} r={obj.radius || 40} fill="transparent" />
      {children}
      {isHinted && !isFound && (
        <g className="hint-beacon pointer-events-none">
          <circle
            cx={obj.x}
            cy={obj.y}
            r={(obj.radius || 40) + 12}
            fill="rgba(212, 168, 83, 0.14)"
            stroke="#f1d38a"
            strokeWidth="2.5"
            strokeDasharray="7 5"
          />
          <circle
            cx={obj.x}
            cy={obj.y}
            r={(obj.radius || 40) + 22}
            fill="none"
            stroke="rgba(241, 211, 138, 0.45)"
            strokeWidth="1.5"
          />
        </g>
      )}
    </g>
  );
}

/**
 * Shared floating dust motes for atmospheric room depth.
 */
export function DustMotes({ motes }) {
  return (
    <g className="pointer-events-none">
      {motes.map((m, idx) => (
        <circle
          key={idx}
          cx={m.x}
          cy={m.y}
          r={m.r || 2}
          fill="#f1d38a"
          opacity={m.o || 0.35}
          className="dust-mote"
          style={{ animationDelay: `${(idx * 0.7) % 5}s` }}
        />
      ))}
    </g>
  );
}
