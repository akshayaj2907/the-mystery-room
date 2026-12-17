import React, { useMemo, useRef, useState } from 'react';
import { DIFFICULTY_MODES } from '../utils/scoring';
import Room1Attic from './scenes/Room1Attic';
import Room2Library from './scenes/Room2Library';
import Room3Lab from './scenes/Room3Lab';
import Room4Office from './scenes/Room4Office';
import Room5Mansion from './scenes/Room5Mansion';

const SCENE_COMPONENTS = {
  'forgotten-attic': Room1Attic,
  'haunted-library': Room2Library,
  'abandoned-laboratory': Room3Lab,
  'detective-office': Room4Office,
  'secret-mansion': Room5Mansion,
};

/**
 * Interactive SVG game scene container.
 * Maps pointer clicks cleanly across any screen size using SVG viewBox coordinates (1200x720).
 */
export default function RoomScene({
  room,
  foundIds = new Set(),
  hintedId = null,
  difficultyMode = 'detective',
  isPaused = false,
  previewOnly = false,
  onFindObject,
  onMisclick,
}) {
  const svgRef = useRef(null);
  const [effects, setEffects] = useState([]);

  const objectMap = useMemo(() => {
    return Object.fromEntries((room?.objects || []).map((obj) => [obj.id, obj]));
  }, [room]);

  const SceneComponent = SCENE_COMPONENTS[room?.id] || Room1Attic;
  const vignetteOpacity = (DIFFICULTY_MODES[difficultyMode] || DIFFICULTY_MODES.detective).vignetteOpacity;

  const pushEffect = (effect) => {
    const id = `${Date.now()}-${Math.random()}`;
    setEffects((prev) => [...prev, { ...effect, id }]);
    setTimeout(() => {
      setEffects((prev) => prev.filter((item) => item.id !== id));
    }, 1150);
  };

  const handleObjectFound = (obj) => {
    if (previewOnly || isPaused || foundIds.has(obj.id)) return;
    pushEffect({
      type: 'found',
      x: obj.x,
      y: obj.y,
      label: `${obj.name} Found!`,
    });
    onFindObject?.(obj);
  };

  const handleBackgroundClick = (e) => {
    if (previewOnly || isPaused) return;
    if (!svgRef.current) return;

    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1200;
    const y = ((e.clientY - rect.top) / rect.height) * 720;

    pushEffect({
      type: 'miss',
      x: Math.max(120, Math.min(1080, x)),
      y: Math.max(70, Math.min(670, y)),
      label: 'Not quite! Keep searching.',
    });
    onMisclick?.();
  };

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-antique-gold/25 bg-mystery-navy shadow-noir select-none">
      <svg
        ref={svgRef}
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid meet"
        onClick={handleBackgroundClick}
        className={`block w-full h-auto ${previewOnly ? 'pointer-events-none' : 'cursor-crosshair'}`}
      >
        <SceneComponent
          objectMap={objectMap}
          foundIds={foundIds}
          hintedId={hintedId}
          onFind={handleObjectFound}
        />

        {/* Atmospheric vignette scaled by difficulty */}
        {!previewOnly && (
          <defs>
            <radialGradient id="roomVignette" cx="50%" cy="50%" r="65%">
              <stop offset="55%" stopColor="rgba(0,0,0,0)" />
              <stop offset="100%" stopColor={`rgba(4,6,12,${vignetteOpacity})`} />
            </radialGradient>
          </defs>
        )}
        {!previewOnly && <rect x="0" y="0" width="1200" height="720" fill="url(#roomVignette)" className="pointer-events-none" />}

        {/* Visual feedback bursts inside SVG coordinates */}
        {effects.map((fx) =>
          fx.type === 'found' ? (
            <g key={fx.id} className="pointer-events-none">
              <circle cx={fx.x} cy={fx.y} r="36" fill="rgba(212, 168, 83, 0.2)" stroke="#f1d38a" strokeWidth="3">
                <animate attributeName="r" from="12" to="56" dur="0.7s" fill="freeze" />
                <animate attributeName="opacity" from="1" to="0" dur="0.7s" fill="freeze" />
              </circle>
              <g transform={`translate(${fx.x}, ${Math.max(48, fx.y - 34)})`}>
                <rect x="-85" y="-16" width="170" height="28" rx="14" fill="#101524" stroke="#d4a853" strokeWidth="1.5" />
                <text x="0" y="3" textAnchor="middle" fill="#f1d38a" fontSize="13" fontWeight="600">
                  ✓ {fx.label}
                </text>
              </g>
            </g>
          ) : (
            <g key={fx.id} className="pointer-events-none">
              <circle cx={fx.x} cy={fx.y} r="10" fill="none" stroke="#dc2626" strokeWidth="2">
                <animate attributeName="r" from="6" to="26" dur="0.45s" fill="freeze" />
                <animate attributeName="opacity" from="0.9" to="0" dur="0.45s" fill="freeze" />
              </circle>
              <g transform={`translate(${fx.x}, ${Math.max(42, fx.y - 24)})`}>
                <rect x="-105" y="-15" width="210" height="26" rx="13" fill="rgba(20, 12, 14, 0.92)" stroke="#9e2a2b" strokeWidth="1.2" />
                <text x="0" y="2" textAnchor="middle" fill="#fca5a5" fontSize="12.5" fontWeight="500">
                  {fx.label}
                </text>
              </g>
            </g>
          )
        )}
      </svg>

      {/* Pause Overlay */}
      {isPaused && !previewOnly && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-mystery-bg/85 backdrop-blur-md p-6 text-center">
          <p className="font-display text-2xl sm:text-3xl tracking-widest text-antique-gold">INVESTIGATION PAUSED</p>
          <p className="mt-2 max-w-md text-sm text-parchment-muted">
            The room is sealed while you take a breath. Resume whenever you are ready to continue searching.
          </p>
        </div>
      )}
    </div>
  );
}
