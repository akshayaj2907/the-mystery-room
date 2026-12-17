import React from 'react';
import { DustMotes, HiddenObject } from './SceneHelpers';

const MOTES = [
  { x: 310, y: 180, r: 1.8 },
  { x: 540, y: 145, r: 2.0 },
  { x: 760, y: 210, r: 1.6 },
  { x: 420, y: 310, r: 1.4 },
  { x: 880, y: 295, r: 1.9 },
];

export default function Room3Lab({ objectMap, foundIds, hintedId, onFind }) {
  return (
    <g>
      <defs>
        <linearGradient id="labWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f171e" />
          <stop offset="65%" stopColor="#19252d" />
          <stop offset="100%" stopColor="#10161a" />
        </linearGradient>
        <radialGradient id="crtGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="rgba(52, 211, 153, 0.36)" />
          <stop offset="100%" stopColor="rgba(52, 211, 153, 0)" />
        </radialGradient>
        <radialGradient id="cageLamp" cx="50%" cy="20%" r="60%">
          <stop offset="0%" stopColor="rgba(245, 200, 107, 0.25)" />
          <stop offset="100%" stopColor="rgba(245, 200, 107, 0)" />
        </radialGradient>
      </defs>

      {/* Lab Wall & Tiled Backsplash */}
      <rect x="0" y="0" width="1200" height="720" fill="url(#labWall)" />
      <rect x="0" y="290" width="1200" height="200" fill="#1d2b32" opacity="0.7" />
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={`tv-${i}`} x1={i * 80} y1="290" x2={i * 80} y2="490" stroke="#111a20" strokeWidth="1.5" />
      ))}
      {[330, 370, 410, 450].map((y) => (
        <line key={`th-${y}`} x1="0" y1={y} x2="1200" y2={y} stroke="#111a20" strokeWidth="1.5" />
      ))}

      {/* Floor */}
      <rect x="0" y="545" width="1200" height="175" fill="#161b20" />
      <line x1="0" y1="545" x2="1200" y2="545" stroke="#0c0f12" strokeWidth="3" />

      {/* Overhead Industrial Cage Lamps */}
      {[340, 740].map((lx, idx) => (
        <g key={idx}>
          <ellipse cx={lx} cy="210" rx="190" ry="160" fill="url(#cageLamp)" className="pointer-events-none" />
          <line x1={lx} y1="0" x2={lx} y2="62" stroke="#303b42" strokeWidth="4" />
          <polygon points={`${lx - 28},62 ${lx + 28},62 ${lx + 42},86 ${lx - 42},86`} fill="#273238" stroke="#12181c" strokeWidth="2" />
          <ellipse cx={lx} cy="89" rx="14" ry="8" fill="#f7d58b" opacity="0.85" />
        </g>
      ))}

      {/* Left Chalkboard with Formulas */}
      <g>
        <rect x="48" y="105" width="195" height="150" fill="#172420" stroke="#573d29" strokeWidth="7" />
        <text x="66" y="140" fill="#a7c4b8" fontSize="14" fontFamily="serif" opacity="0.7">
          C₈H₁₀N₄O₂ + H₂O
        </text>
        <path d="M68,168 L98,168 L112,188 L88,205 L68,188 Z" stroke="#a7c4b8" strokeWidth="1.5" fill="none" opacity="0.6" />
        <line x1="135" y1="175" x2="215" y2="175" stroke="#a7c4b8" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.55" />
        <text x="135" y="210" fill="#a7c4b8" fontSize="13" fontFamily="monospace" opacity="0.65">
          T = 412K · [4.2]
        </text>
      </g>

      {/* Upper Glassware Apothecary Shelf */}
      <g>
        <rect x="290" y="214" width="245" height="14" fill="#463123" stroke="#1b120c" strokeWidth="2" />
        {/* Decoy jars & flasks */}
        <rect x="305" y="168" width="24" height="46" rx="4" fill="#4a7c66" opacity="0.65" stroke="#1e362c" strokeWidth="1.5" />
        <circle cx="422" cy="196" r="18" fill="#7c3e48" opacity="0.6" stroke="#2d171a" strokeWidth="1.5" />
        <rect x="417" y="165" width="10" height="18" fill="#7c3e48" opacity="0.6" />
        <rect x="468" y="172" width="28" height="42" rx="3" fill="#5e6b73" opacity="0.75" stroke="#262c30" strokeWidth="1.5" />
        <rect x="472" y="185" width="20" height="12" fill="#d9ccb4" opacity="0.7" />
      </g>

      {/* Center Pegboard Tool Rack */}
      <g>
        <rect x="575" y="162" width="175" height="122" rx="4" fill="#2c241d" stroke="#15100c" strokeWidth="3" />
        {/* Peg holes grid */}
        {Array.from({ length: 6 }).map((_, c) =>
          Array.from({ length: 4 }).map((__, r) => (
            <circle key={`${c}-${r}`} cx={596 + c * 26} cy={184 + r * 26} r="2" fill="#130f0c" />
          ))
        )}
        {/* Decoy wrench & goggles on pegboard */}
        <rect x="598" y="186" width="8" height="58" rx="3" fill="#7d8a94" />
        <circle cx="602" cy="186" r="8" fill="none" stroke="#7d8a94" strokeWidth="4" />
        <ellipse cx="705" cy="212" rx="16" ry="11" fill="#3a5969" stroke="#9aa5ad" strokeWidth="3" />
      </g>

      {/* Right Steel Specimen Cabinet */}
      <g>
        <rect x="935" y="128" width="210" height="395" rx="4" fill="#28353d" stroke="#12181c" strokeWidth="3" />
        <rect x="952" y="148" width="176" height="190" fill="#131c22" stroke="#475b66" strokeWidth="2" />
        <line x1="952" y1="210" x2="1128" y2="210" stroke="#475b66" strokeWidth="4" />
        <line x1="952" y1="274" x2="1128" y2="274" stroke="#475b66" strokeWidth="4" />
        {/* Decoy specimen bottles in cabinet */}
        <rect x="970" y="168" width="24" height="40" rx="3" fill="#52786a" opacity="0.7" />
        <rect x="1012" y="174" width="22" height="34" rx="3" fill="#7e6145" opacity="0.7" />
        <rect x="975" y="232" width="28" height="40" rx="4" fill="#466882" opacity="0.7" />
        <rect x="1020" y="238" width="20" height="34" rx="3" fill="#6b4b5c" opacity="0.7" />
        {/* Lower cabinet doors */}
        <rect x="952" y="352" width="84" height="154" fill="#222d34" stroke="#12181c" strokeWidth="2" />
        <rect x="1044" y="352" width="84" height="154" fill="#222d34" stroke="#12181c" strokeWidth="2" />
        <rect x="1024" y="405" width="6" height="28" rx="2" fill="#8fa0ab" />
      </g>

      {/* Main Laboratory Workbench */}
      <g>
        <rect x="68" y="468" width="830" height="26" rx="3" fill="#3a2f29" stroke="#17120f" strokeWidth="2.5" />
        <rect x="92" y="494" width="785" height="122" fill="#24292e" stroke="#131619" strokeWidth="2" />
        {/* Bench drawers & lower open shelf */}
        <rect x="115" y="510" width="165" height="44" fill="#2d343b" stroke="#171b1f" strokeWidth="2" />
        <rect x="305" y="510" width="165" height="44" fill="#2d343b" stroke="#171b1f" strokeWidth="2" />
        <rect x="495" y="542" width="225" height="62" fill="#171b1f" stroke="#2d343b" strokeWidth="2" />
        <rect x="745" y="510" width="115" height="90" fill="#2d343b" stroke="#171b1f" strokeWidth="2" />

        {/* Test tube wooden rack on left bench */}
        <rect x="210" y="446" width="110" height="22" fill="#523929" stroke="#1e140d" strokeWidth="1.5" />
        <rect x="215" y="418" width="100" height="7" fill="#523929" />
        {[226, 244, 280, 298].map((tx, idx) => (
          <g key={tx}>
            <rect x={tx} y="406" width="10" height="42" rx="4" fill="rgba(180, 225, 235, 0.35)" stroke="#7fa7b3" strokeWidth="1.2" />
            <rect
              x={tx + 1.5}
              y="424"
              width="7"
              height="22"
              rx="2"
              fill={idx % 2 === 0 ? '#40916c' : '#d4a853'}
              opacity="0.8"
            />
          </g>
        ))}

        {/* Bunsen Burner & Erlenmeyer Flask (Center-Left) */}
        <path d="M372,468 L388,422 L402,422 L418,468 Z" fill="rgba(190, 230, 240, 0.3)" stroke="#88b8c4" strokeWidth="1.8" />
        <polygon points="376,466 383,446 407,446 414,466" fill="#52b788" opacity="0.65" />
        <rect x="389" y="408" width="12" height="14" fill="rgba(190, 230, 240, 0.3)" stroke="#88b8c4" strokeWidth="1.5" />

        {/* Vintage CRT Terminal (Right side of bench) */}
        <circle cx="765" cy="400" r="88" fill="url(#crtGlow)" className="pointer-events-none" />
        <rect x="705" y="346" width="124" height="98" rx="8" fill="#8b8878" stroke="#36352f" strokeWidth="3" />
        <rect x="719" y="358" width="96" height="72" rx="5" fill="#0d2118" stroke="#2c332d" strokeWidth="2" />
        <path d="M726,396 Q742,374 756,396 T786,396 T808,384" stroke="#34d399" strokeWidth="2.2" fill="none" />
        <text x="726" y="374" fill="#34d399" fontSize="9" fontFamily="monospace">
          SPECIMEN #09 OK
        </text>
        <rect x="696" y="446" width="136" height="22" rx="2" fill="#737062" stroke="#2d2c26" strokeWidth="2" />
      </g>

      {/* Decoy Wooden Crate (Bottom Left) & Coiled Floor Cables (Bottom Right) */}
      <rect x="115" y="618" width="110" height="75" fill="#463122" stroke="#1b120c" strokeWidth="2" />
      <path d="M845,635 Q895,605 945,638 T1035,628" fill="none" stroke="#2c3238" strokeWidth="7" strokeLinecap="round" />
      <path d="M860,652 Q915,628 965,654" fill="none" stroke="#69342c" strokeWidth="4" strokeLinecap="round" />

      {/* ================================================================= */}
      {/* 11 INTERACTIVE HIDDEN OBJECTS (Coordinates match rooms.js 100%)    */}
      {/* ================================================================= */}

      {/* 1. Brass Microscope (505, 425) */}
      <HiddenObject
        obj={objectMap['brass-microscope']}
        isFound={foundIds.has('brass-microscope')}
        isHinted={hintedId === 'brass-microscope'}
        onFind={onFind}
      >
        <g transform="translate(505, 425)">
          <rect x="-18" y="34" width="36" height="8" rx="2" fill="#9c7532" stroke="#3c2b0e" strokeWidth="1.5" />
          <path d="M8,34 Q24,5 6,-22" fill="none" stroke="#b98e3e" strokeWidth="6" strokeLinecap="round" />
          <rect x="-14" y="8" width="24" height="5" fill="#2d333b" />
          <g transform="rotate(-24)">
            <rect x="-6" y="-36" width="12" height="38" rx="2" fill="#c79c49" stroke="#3c2b0e" strokeWidth="1.5" />
            <rect x="-8" y="-40" width="16" height="6" fill="#2d333b" />
          </g>
        </g>
      </HiddenObject>

      {/* 2. Vial of Blue Elixir (265, 440) */}
      <HiddenObject
        obj={objectMap['blue-elixir']}
        isFound={foundIds.has('blue-elixir')}
        isHinted={hintedId === 'blue-elixir'}
        onFind={onFind}
      >
        <g transform="translate(265, 440)">
          <rect x="-6" y="-22" width="12" height="38" rx="5" fill="rgba(165, 226, 255, 0.35)" stroke="#7ac4e6" strokeWidth="1.5" />
          <rect x="-4.5" y="-6" width="9" height="20" rx="3" fill="#2b8be6" />
          <rect x="-4" y="-26" width="8" height="5" fill="#8f603c" />
        </g>
      </HiddenObject>

      {/* 3. Copper Stethoscope (965, 390) */}
      <HiddenObject
        obj={objectMap['stethoscope']}
        isFound={foundIds.has('stethoscope')}
        isHinted={hintedId === 'stethoscope'}
        onFind={onFind}
      >
        <g transform="translate(965, 390)">
          <path d="M-14,-20 Q0,-34 14,-20 Q18,8 0,18 Q-18,8 -14,-20" fill="none" stroke="#c87d55" strokeWidth="3.5" />
          <circle cx="0" cy="22" r="7" fill="#d9b48f" stroke="#5c3621" strokeWidth="2" />
          <circle cx="-14" cy="-22" r="3" fill="#222" />
          <circle cx="14" cy="-22" r="3" fill="#222" />
        </g>
      </HiddenObject>

      {/* 4. Vintage Floppy Disk (825, 465) */}
      <HiddenObject
        obj={objectMap['floppy-disk']}
        isFound={foundIds.has('floppy-disk')}
        isHinted={hintedId === 'floppy-disk'}
        onFind={onFind}
      >
        <g transform="translate(825, 465) rotate(8)">
          <rect x="-15" y="-15" width="30" height="30" rx="2" fill="#25364a" stroke="#0f1721" strokeWidth="1.8" />
          <rect x="-8" y="-15" width="16" height="10" fill="#a7b5c4" />
          <rect x="-10" y="2" width="20" height="11" fill="#e2d9c8" />
        </g>
      </HiddenObject>

      {/* 5. Confidential Rubber Stamp (600, 585) */}
      <HiddenObject
        obj={objectMap['rubber-stamp']}
        isFound={foundIds.has('rubber-stamp')}
        isHinted={hintedId === 'rubber-stamp'}
        onFind={onFind}
      >
        <g transform="translate(600, 585)">
          <rect x="-16" y="4" width="32" height="8" rx="1" fill="#7c3e32" stroke="#2c120d" strokeWidth="1.5" />
          <rect x="-14" y="12" width="28" height="4" fill="#9e2a2b" />
          <path d="M-4,4 L-6,-14 Q0,-22 6,-14 L4,4 Z" fill="#8f5d38" stroke="#362010" strokeWidth="1.5" />
        </g>
      </HiddenObject>

      {/* 6. Cracked Beaker (355, 198) */}
      <HiddenObject
        obj={objectMap['cracked-beaker']}
        isFound={foundIds.has('cracked-beaker')}
        isHinted={hintedId === 'cracked-beaker'}
        onFind={onFind}
      >
        <g transform="translate(355, 198)">
          <path d="M-12,-14 L12,-14 L14,15 L-14,15 Z" fill="rgba(182, 224, 236, 0.28)" stroke="#92c2cf" strokeWidth="1.8" />
          <path d="M-4,-10 L2,-2 L-3,6 L4,12" stroke="#e2f1f5" strokeWidth="1.4" fill="none" />
          <line x1="-8" y1="0" x2="-2" y2="0" stroke="#92c2cf" strokeWidth="1.2" />
          <line x1="-8" y1="7" x2="-2" y2="7" stroke="#92c2cf" strokeWidth="1.2" />
        </g>
      </HiddenObject>

      {/* 7. Brass Scale Weights (165, 615) */}
      <HiddenObject
        obj={objectMap['brass-weights']}
        isFound={foundIds.has('brass-weights')}
        isHinted={hintedId === 'brass-weights'}
        onFind={onFind}
      >
        <g transform="translate(165, 615)">
          <rect x="-16" y="-8" width="14" height="16" rx="2" fill="#c79b45" stroke="#47330e" strokeWidth="1.5" />
          <circle cx="-9" cy="-11" r="3.5" fill="#c79b45" />
          <rect x="2" y="-3" width="11" height="11" rx="2" fill="#b88d3a" stroke="#47330e" strokeWidth="1.5" />
          <circle cx="7.5" cy="-6" r="2.8" fill="#b88d3a" />
        </g>
      </HiddenObject>

      {/* 8. Specimen Jar (1085, 245) */}
      <HiddenObject
        obj={objectMap['specimen-jar']}
        isFound={foundIds.has('specimen-jar')}
        isHinted={hintedId === 'specimen-jar'}
        onFind={onFind}
      >
        <g transform="translate(1085, 245)">
          <rect x="-13" y="-14" width="26" height="36" rx="5" fill="rgba(166, 224, 200, 0.3)" stroke="#7ab39c" strokeWidth="1.8" />
          <rect x="-10" y="-20" width="20" height="7" rx="1" fill="#6b5139" />
          <circle cx="0" cy="4" r="7" fill="#9c4242" opacity="0.8" />
        </g>
      </HiddenObject>

      {/* 9. Leather Lab Notebook (122, 448) */}
      <HiddenObject
        obj={objectMap['lab-notebook']}
        isFound={foundIds.has('lab-notebook')}
        isHinted={hintedId === 'lab-notebook'}
        onFind={onFind}
      >
        <g transform="translate(122, 448) rotate(-8)">
          <rect x="-24" y="-15" width="48" height="30" rx="2" fill="#5e3a24" stroke="#221208" strokeWidth="2" />
          <rect x="-19" y="-12" width="17" height="24" fill="#dfd2b8" />
          <rect x="2" y="-12" width="17" height="24" fill="#dfd2b8" />
          <line x1="-15" y1="-5" x2="-6" y2="-5" stroke="#5e4b3c" strokeWidth="1.5" />
          <line x1="6" y1="0" x2="15" y2="0" stroke="#5e4b3c" strokeWidth="1.5" />
        </g>
      </HiddenObject>

      {/* 10. Brass Calipers (650, 245) */}
      <HiddenObject
        obj={objectMap['brass-calipers']}
        isFound={foundIds.has('brass-calipers')}
        isHinted={hintedId === 'brass-calipers'}
        onFind={onFind}
      >
        <g transform="translate(650, 245) rotate(15)">
          <rect x="-22" y="-3" width="44" height="5" fill="#d4a853" stroke="#47330e" strokeWidth="1.2" />
          <polygon points="-20,-3 -20,16 -14,2" fill="#d4a853" stroke="#47330e" strokeWidth="1.2" />
          <polygon points="0,-3 0,16 6,2" fill="#d4a853" stroke="#47330e" strokeWidth="1.2" />
        </g>
      </HiddenObject>

      {/* 11. Security Keycard (920, 622) */}
      <HiddenObject
        obj={objectMap['keycard-badge']}
        isFound={foundIds.has('keycard-badge')}
        isHinted={hintedId === 'keycard-badge'}
        onFind={onFind}
      >
        <g transform="translate(920, 622) rotate(-18)">
          <rect x="-17" y="-11" width="34" height="22" rx="2.5" fill="#e5e7eb" stroke="#4b5563" strokeWidth="1.5" />
          <rect x="-17" y="-6" width="34" height="5" fill="#9e2a2b" />
          <rect x="-12" y="2" width="10" height="7" fill="#374151" />
        </g>
      </HiddenObject>

      <DustMotes motes={MOTES} />
    </g>
  );
}
