import React from 'react';
import { DustMotes, HiddenObject } from './SceneHelpers';

const MOTES = [
  { x: 460, y: 150, r: 2.0 },
  { x: 540, y: 185, r: 1.8 },
  { x: 660, y: 145, r: 2.1 },
  { x: 600, y: 230, r: 1.5 },
  { x: 730, y: 215, r: 1.7 },
];

export default function Room5Mansion({ objectMap, foundIds, hintedId, onFind }) {
  return (
    <g>
      <defs>
        <linearGradient id="mansionWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c0f16" />
          <stop offset="65%" stopColor="#2c1721" />
          <stop offset="100%" stopColor="#170c12" />
        </linearGradient>
        <radialGradient id="chandelierGlow" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="rgba(247, 209, 120, 0.36)" />
          <stop offset="100%" stopColor="rgba(247, 209, 120, 0)" />
        </radialGradient>
      </defs>

      {/* Damask Wallpaper Background */}
      <rect x="0" y="0" width="1200" height="720" fill="url(#mansionWall)" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={`dw-${i}`} x1={100 * i} y1="0" x2={100 * i} y2="540" stroke="#3b1d2b" strokeWidth="2" opacity="0.5" />
      ))}

      {/* Checkerboard Marble Floor */}
      <rect x="0" y="540" width="1200" height="180" fill="#18161a" />
      {Array.from({ length: 15 }).map((_, col) =>
        Array.from({ length: 3 }).map((__, row) =>
          (col + row) % 2 === 0 ? (
            <rect
              key={`tile-${col}-${row}`}
              x={col * 85 - 20}
              y={540 + row * 60}
              width="85"
              height="60"
              fill="#2a262e"
              opacity="0.7"
            />
          ) : null
        )
      )}

      {/* Crimson Runner Rug */}
      <polygon points="180,680 1020,680 940,565 260,565" fill="#5e1623" stroke="#b58d3d" strokeWidth="4" />

      {/* Tall Bay Window with Velvet Drapes (Left) */}
      <g>
        <rect x="200" y="65" width="150" height="340" fill="#0d1729" stroke="#d4a853" strokeWidth="4" />
        <line x1="275" y1="65" x2="275" y2="405" stroke="#2c221e" strokeWidth="5" />
        <line x1="200" y1="210" x2="350" y2="210" stroke="#2c221e" strokeWidth="5" />
        <path d="M180,55 Q230,220 205,420 L175,420 L175,55 Z" fill="#681828" stroke="#300911" strokeWidth="2" />
        <path d="M370,55 Q320,220 345,420 L375,420 L375,55 Z" fill="#681828" stroke="#300911" strokeWidth="2" />
      </g>

      {/* Crystal Chandelier (Top Center) */}
      <g>
        <ellipse cx="600" cy="145" rx="220" ry="140" fill="url(#chandelierGlow)" className="pointer-events-none" />
        <line x1="600" y1="0" x2="600" y2="68" stroke="#c79a46" strokeWidth="5" />
        <path d="M510,122 Q600,152 690,122" fill="none" stroke="#d4a853" strokeWidth="4" />
        <path d="M535,96 Q600,124 665,96" fill="none" stroke="#d4a853" strokeWidth="3.5" />
        {[515, 555, 600, 645, 685].map((cx, i) => (
          <g key={i}>
            <rect x={cx - 3} y="92" width="6" height="16" fill="#f3e9d2" />
            <circle cx={cx} cy="86" r="6" fill="#f7b733" opacity="0.9" />
            <polygon points={`${cx},124 ${cx - 5},144 ${cx + 5},144`} fill="#cbe6f5" opacity="0.7" />
          </g>
        ))}
      </g>

      {/* Marble Fireplace (Center) */}
      <g>
        <rect x="468" y="346" width="264" height="22" rx="3" fill="#cfc7bc" stroke="#6c645c" strokeWidth="2" />
        <rect x="488" y="368" width="224" height="175" fill="#b8afa4" stroke="#6c645c" strokeWidth="2" />
        <path d="M535,543 L535,432 Q600,395 665,432 L665,543 Z" fill="#180f11" />
        <path d="M575,522 Q595,468 610,522 Q624,475 636,522 Z" fill="#e87a24" opacity="0.88" />
        {/* Decoy candelabra on mantel */}
        <line x1="515" y1="312" x2="515" y2="346" stroke="#d4a853" strokeWidth="3" />
        <line x1="502" y1="326" x2="528" y2="326" stroke="#d4a853" strokeWidth="2.5" />
        <circle cx="502" cy="316" r="4" fill="#f7b733" />
        <circle cx="528" cy="316" r="4" fill="#f7b733" />
      </g>

      {/* Gilded Oil Portrait (Center-Right) */}
      <g>
        <rect x="780" y="102" width="126" height="156" fill="#2c1d24" stroke="#d4a853" strokeWidth="7" />
        <rect x="794" y="116" width="98" height="128" fill="#1e2430" />
        <circle cx="843" cy="158" r="18" fill="#bda08a" opacity="0.7" />
        <path d="M808,236 Q843,178 878,236" fill="#5e1b29" />
      </g>

      {/* Gilded Curio Display Cabinet (Far Right) */}
      <g>
        <rect x="978" y="218" width="165" height="330" rx="6" fill="#3a231c" stroke="#c79a46" strokeWidth="3" />
        <rect x="994" y="238" width="133" height="248" fill="#1c1518" stroke="#8c6930" strokeWidth="2" />
        <line x1="994" y1="328" x2="1127" y2="328" stroke="#8c6930" strokeWidth="4" />
        <line x1="994" y1="418" x2="1127" y2="418" stroke="#8c6930" strokeWidth="4" />
        {/* Decoy porcelain plates */}
        <circle cx="1065" cy="285" r="22" fill="#d9e2ec" stroke="#486581" strokeWidth="2" />
        <circle cx="1025" cy="378" r="16" fill="#c79a46" opacity="0.7" />
      </g>

      {/* Grand Piano Corner (Far Left) */}
      <g>
        <path d="M30,418 L195,418 Q210,492 155,522 L30,522 Z" fill="#151214" stroke="#362d32" strokeWidth="3" />
        <rect x="40" y="458" width="145" height="16" fill="#f3f4f6" />
        <rect x="52" y="522" width="14" height="68" fill="#1a1517" />
        <rect x="165" y="522" width="14" height="68" fill="#1a1517" />
      </g>

      {/* Tufted Velvet Settee (Center-Left) */}
      <g transform="translate(310, 488)">
        <rect x="12" y="10" width="142" height="58" rx="18" fill="#6b1d2f" stroke="#2c0911" strokeWidth="2.5" />
        <rect x="0" y="34" width="24" height="44" rx="10" fill="#7d2337" stroke="#2c0911" strokeWidth="2" />
        <rect x="142" y="34" width="24" height="44" rx="10" fill="#7d2337" stroke="#2c0911" strokeWidth="2" />
        <rect x="20" y="46" width="126" height="24" rx="5" fill="#82263b" />
        <rect x="18" y="72" width="12" height="22" fill="#4f3322" />
        <rect x="136" y="72" width="12" height="22" fill="#4f3322" />
      </g>

      {/* Carved Mahogany Side Table (Right-Center) */}
      <g>
        <rect x="815" y="504" width="102" height="16" rx="2" fill="#4a2c1d" stroke="#1b0f09" strokeWidth="2" />
        <rect x="832" y="520" width="12" height="72" fill="#3a2216" />
        <rect x="888" y="520" width="12" height="72" fill="#3a2216" />
      </g>

      {/* Open Velvet Cushion beside Hearth */}
      <ellipse cx="525" cy="482" rx="28" ry="12" fill="#5e1623" stroke="#d4a853" strokeWidth="2" />

      {/* ================================================================= */}
      {/* 12 INTERACTIVE HIDDEN OBJECTS (Coordinates match rooms.js 100%)    */}
      {/* ================================================================= */}

      {/* 1. Emerald Necklace (1015, 315) */}
      <HiddenObject
        obj={objectMap['emerald-necklace']}
        isFound={foundIds.has('emerald-necklace')}
        isHinted={hintedId === 'emerald-necklace'}
        onFind={onFind}
      >
        <g transform="translate(1015, 315)">
          <path d="M-15,-12 Q0,10 15,-12" fill="none" stroke="#d4a853" strokeWidth="2.5" />
          <polygon points="0,4 5,11 0,18 -5,11" fill="#10b981" stroke="#064e3b" strokeWidth="1.2" />
          <circle cx="-8" cy="-2" r="2.5" fill="#10b981" />
          <circle cx="8" cy="-2" r="2.5" fill="#10b981" />
        </g>
      </HiddenObject>

      {/* 2. Jeweled Fabergé Egg (600, 342) */}
      <HiddenObject
        obj={objectMap['jeweled-egg']}
        isFound={foundIds.has('jeweled-egg')}
        isHinted={hintedId === 'jeweled-egg'}
        onFind={onFind}
      >
        <g transform="translate(600, 342)">
          <ellipse cx="0" cy="-2" rx="11" ry="15" fill="#2d4c85" stroke="#e3b859" strokeWidth="2.2" />
          <path d="M-10,-2 L10,-2" stroke="#e3b859" strokeWidth="2" />
          <circle cx="0" cy="-8" r="2.5" fill="#f59e0b" />
          <rect x="-7" y="13" width="14" height="4" fill="#d4a853" />
        </g>
      </HiddenObject>

      {/* 3. Silver Goblet (155, 412) */}
      <HiddenObject
        obj={objectMap['silver-goblet']}
        isFound={foundIds.has('silver-goblet')}
        isHinted={hintedId === 'silver-goblet'}
        onFind={onFind}
      >
        <g transform="translate(155, 412)">
          <path d="M-12,-18 L12,-18 Q10,0 0,2 Q-10,0 -12,-18 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.8" />
          <rect x="-2.5" y="2" width="5" height="14" fill="#94a3b8" />
          <ellipse cx="0" cy="17" rx="9" ry="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        </g>
      </HiddenObject>

      {/* 4. Ivory Chess Queen (432, 515) */}
      <HiddenObject
        obj={objectMap['ivory-chess-queen']}
        isFound={foundIds.has('ivory-chess-queen')}
        isHinted={hintedId === 'ivory-chess-queen'}
        onFind={onFind}
      >
        <g transform="translate(432, 515)">
          <circle cx="0" cy="-19" r="3" fill="#f3ead8" />
          <polygon points="-7,-15 0,-8 7,-15 5,-4 -5,-4" fill="#e6dcc6" stroke="#6b5e4c" strokeWidth="1.2" />
          <path d="M-6,-4 L6,-4 L9,14 L-9,14 Z" fill="#e6dcc6" stroke="#6b5e4c" strokeWidth="1.5" />
          <rect x="-10" y="14" width="20" height="4" rx="1" fill="#d4c7ac" />
        </g>
      </HiddenObject>

      {/* 5. Cameo Brooch (295, 245) */}
      <HiddenObject
        obj={objectMap['cameo-brooch']}
        isFound={foundIds.has('cameo-brooch')}
        isHinted={hintedId === 'cameo-brooch'}
        onFind={onFind}
      >
        <g transform="translate(295, 245)">
          <ellipse cx="0" cy="0" rx="11" ry="14" fill="#9c4855" stroke="#e5b85b" strokeWidth="3" />
          <circle cx="0" cy="-2" r="5" fill="#f3ead8" />
          <path d="M-5,8 Q0,2 5,8" fill="#f3ead8" />
        </g>
      </HiddenObject>

      {/* 6. Ornate Hand Mirror (762, 625) */}
      <HiddenObject
        obj={objectMap['hand-mirror']}
        isFound={foundIds.has('hand-mirror')}
        isHinted={hintedId === 'hand-mirror'}
        onFind={onFind}
      >
        <g transform="translate(762, 625) rotate(-25)">
          <rect x="-3" y="10" width="6" height="20" rx="2" fill="#d4a853" stroke="#5c4010" strokeWidth="1.5" />
          <ellipse cx="0" cy="-4" rx="13" ry="16" fill="#94a3b8" stroke="#d4a853" strokeWidth="3.5" />
          <line x1="-6" y1="-10" x2="5" y2="2" stroke="#ffffff" strokeWidth="2" opacity="0.55" />
        </g>
      </HiddenObject>

      {/* 7. Masquerade Mask (585, 152) */}
      <HiddenObject
        obj={objectMap['velvet-mask']}
        isFound={foundIds.has('velvet-mask')}
        isHinted={hintedId === 'velvet-mask'}
        onFind={onFind}
      >
        <g transform="translate(585, 152) rotate(-10)">
          <path
            d="M-22,-4 Q-11,-14 0,-6 Q11,-14 22,-4 Q18,12 6,7 Q0,4 -6,7 Q-18,12 -22,-4 Z"
            fill="#4c1d95"
            stroke="#e5b85b"
            strokeWidth="2"
          />
          <ellipse cx="-9" cy="-1" rx="4.5" ry="2.8" fill="#0f0a17" />
          <ellipse cx="9" cy="-1" rx="4.5" ry="2.8" fill="#0f0a17" />
        </g>
      </HiddenObject>

      {/* 8. Pearl Earring (248, 618) */}
      <HiddenObject
        obj={objectMap['pearl-earring']}
        isFound={foundIds.has('pearl-earring')}
        isHinted={hintedId === 'pearl-earring'}
        onFind={onFind}
      >
        <g transform="translate(248, 618)">
          <circle cx="0" cy="-8" r="3" fill="#d4a853" />
          <circle cx="0" cy="4" r="7" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="-2" cy="2" r="2" fill="#ffffff" />
        </g>
      </HiddenObject>

      {/* 9. Ruby Signet Ring (525, 472) */}
      <HiddenObject
        obj={objectMap['ruby-ring']}
        isFound={foundIds.has('ruby-ring')}
        isHinted={hintedId === 'ruby-ring'}
        onFind={onFind}
      >
        <g transform="translate(525, 472)">
          <circle cx="0" cy="2" r="9" fill="none" stroke="#e5b85b" strokeWidth="3.5" />
          <polygon points="0,-12 5,-7 0,-2 -5,-7" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.2" />
        </g>
      </HiddenObject>

      {/* 10. Porcelain Figurine (1068, 448) */}
      <HiddenObject
        obj={objectMap['porcelain-figurine']}
        isFound={foundIds.has('porcelain-figurine')}
        isHinted={hintedId === 'porcelain-figurine'}
        onFind={onFind}
      >
        <g transform="translate(1068, 448)">
          <ellipse cx="0" cy="18" rx="11" ry="4" fill="#d4a853" />
          <path d="M-9,16 L-4,-6 L4,-6 L9,16 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          <circle cx="0" cy="-12" r="5.5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
        </g>
      </HiddenObject>

      {/* 11. Antique Music Box (865, 498) */}
      <HiddenObject
        obj={objectMap['music-box']}
        isFound={foundIds.has('music-box')}
        isHinted={hintedId === 'music-box'}
        onFind={onFind}
      >
        <g transform="translate(865, 498)">
          <rect x="-18" y="-8" width="36" height="20" rx="2" fill="#7c4427" stroke="#d4a853" strokeWidth="1.8" />
          <line x1="-18" y1="-2" x2="18" y2="-2" stroke="#d4a853" strokeWidth="1.5" />
          <circle cx="0" cy="-12" r="4" fill="#d4a853" />
        </g>
      </HiddenObject>

      {/* 12. Blackwood Wax Crest (842, 262) */}
      <HiddenObject
        obj={objectMap['crest-signet']}
        isFound={foundIds.has('crest-signet')}
        isHinted={hintedId === 'crest-signet'}
        onFind={onFind}
      >
        <g transform="translate(842, 262)">
          <circle cx="0" cy="0" r="12" fill="#9e2a2b" stroke="#521213" strokeWidth="2" />
          <polygon points="0,-6 4,0 0,6 -4,0" fill="#e5b85b" />
        </g>
      </HiddenObject>

      <DustMotes motes={MOTES} />
    </g>
  );
}
