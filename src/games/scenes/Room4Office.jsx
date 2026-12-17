import React from 'react';
import { DustMotes, HiddenObject } from './SceneHelpers';

const MOTES = [
  { x: 420, y: 170, r: 1.8 },
  { x: 510, y: 240, r: 2.0 },
  { x: 585, y: 195, r: 1.5 },
  { x: 465, y: 310, r: 1.7 },
  { x: 635, y: 280, r: 1.6 },
];

export default function Room4Office({ objectMap, foundIds, hintedId, onFind }) {
  return (
    <g>
      <defs>
        <linearGradient id="officeWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#171311" />
          <stop offset="65%" stopColor="#261f1a" />
          <stop offset="100%" stopColor="#14100d" />
        </linearGradient>
        <radialGradient id="deskLampGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="rgba(245, 195, 95, 0.36)" />
          <stop offset="100%" stopColor="rgba(245, 195, 95, 0)" />
        </radialGradient>
      </defs>

      {/* Walls & Wainscoting */}
      <rect x="0" y="0" width="1200" height="720" fill="url(#officeWall)" />
      <rect x="0" y="385" width="1200" height="165" fill="#1d1510" />
      <rect x="0" y="550" width="1200" height="170" fill="#19130f" />

      {/* Venetian Blind Window (Center-Left) */}
      <g>
        <rect x="372" y="72" width="235" height="278" fill="#0d1729" stroke="#362519" strokeWidth="10" />
        {/* Rain streaks outside */}
        <line x1="410" y1="95" x2="395" y2="160" stroke="#7ea2cc" strokeWidth="1.5" opacity="0.3" />
        <line x1="510" y1="120" x2="495" y2="195" stroke="#7ea2cc" strokeWidth="1.5" opacity="0.3" />
        <line x1="555" y1="88" x2="542" y2="145" stroke="#7ea2cc" strokeWidth="1.5" opacity="0.3" />
        {/* Venetian slats */}
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x="378" y={84 + i * 19} width="223" height="7" fill="#3a322c" opacity="0.82" />
        ))}
      </g>

      {/* Evidence Corkboard (Left Wall) */}
      <g>
        <rect x="65" y="128" width="248" height="245" fill="#704e32" stroke="#382516" strokeWidth="8" />
        {/* Pinned clippings & photos */}
        <rect x="88" y="152" width="58" height="72" fill="#dcd0b8" stroke="#857862" strokeWidth="1" />
        <rect x="172" y="148" width="68" height="52" fill="#e6dcc6" stroke="#857862" strokeWidth="1" />
        <rect x="242" y="218" width="56" height="68" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
        <rect x="96" y="254" width="62" height="50" fill="#d9c6a3" />
        {/* Red detective string */}
        <polyline
          points="118,162 205,172 268,238 128,274 205,172"
          fill="none"
          stroke="#9e2a2b"
          strokeWidth="2"
          opacity="0.85"
        />
        <circle cx="118" cy="162" r="3.5" fill="#dc2626" />
        <circle cx="205" cy="172" r="3.5" fill="#dc2626" />
        <circle cx="268" cy="238" r="3.5" fill="#dc2626" />
        <circle cx="128" cy="274" r="3.5" fill="#dc2626" />
        {/* Corkboard bottom tray */}
        <rect x="65" y="365" width="248" height="12" fill="#462e1b" />
      </g>

      {/* Wall Pendulum Clock (Center-Right) */}
      <g>
        <rect x="648" y="94" width="98" height="176" rx="8" fill="#3a2519" stroke="#180e08" strokeWidth="3" />
        <circle cx="697" cy="142" r="32" fill="#e7dcc4" stroke="#8c6930" strokeWidth="3" />
        <line x1="697" y1="142" x2="697" y2="122" stroke="#1f1712" strokeWidth="2.5" />
        <line x1="697" y1="142" x2="712" y2="148" stroke="#1f1712" strokeWidth="2" />
        <rect x="676" y="188" width="42" height="66" fill="#18100c" stroke="#6c5025" strokeWidth="1.5" />
        <line x1="697" y1="190" x2="697" y2="236" stroke="#c79b45" strokeWidth="2.5" />
        <circle cx="697" cy="240" r="8" fill="#c79b45" />
      </g>

      {/* Steel Filing Cabinets (Right) */}
      <g>
        <rect x="865" y="246" width="142" height="310" rx="3" fill="#38434a" stroke="#181e21" strokeWidth="3" />
        {[262, 334, 406, 478].map((dy, idx) => (
          <g key={idx}>
            <rect x="878" y={dy} width="116" height="62" fill="#445159" stroke="#1e2529" strokeWidth="2" />
            <rect x="920" y={dy + 14} width="32" height="12" fill="#cbd5e1" opacity="0.65" />
            <rect x="924" y={dy + 34} width="24" height="6" rx="2" fill="#94a3b8" />
          </g>
        ))}
      </g>

      {/* Coat Stand with Trench Coat & Fedora (Far Right) */}
      <g>
        <line x1="1085" y1="158" x2="1085" y2="570" stroke="#472f1e" strokeWidth="10" />
        <path d="M1050,575 L1085,550 L1120,575" stroke="#472f1e" strokeWidth="8" fill="none" />
        {/* Trench Coat */}
        <path d="M1055,220 L1115,220 L1128,455 L1044,455 Z" fill="#6b5842" stroke="#2c2218" strokeWidth="2" />
        {/* Fedora */}
        <ellipse cx="1085" cy="158" rx="32" ry="8" fill="#2c2623" />
        <path d="M1066,158 L1072,134 L1098,134 L1104,158 Z" fill="#362f2c" />
        <rect x="1069" y="149" width="32" height="5" fill="#7c2d2d" />
      </g>

      {/* Left Wooden Chair & Wastebasket */}
      <g>
        <rect x="180" y="510" width="90" height="80" fill="#452c1c" stroke="#1b100a" strokeWidth="2" />
        <rect x="175" y="575" width="100" height="14" fill="#593a26" />
        <rect x="185" y="589" width="12" height="68" fill="#3b2517" />
        <rect x="255" y="589" width="12" height="68" fill="#3b2517" />
        {/* Wastebasket */}
        <polygon points="658,568 712,568 704,638 666,638" fill="#373c42" stroke="#181b1f" strokeWidth="2" />
      </g>

      {/* Oak Executive Desk */}
      <g>
        <rect x="315" y="472" width="490" height="24" rx="3" fill="#543622" stroke="#1f130b" strokeWidth="2.5" />
        <rect x="335" y="496" width="125" height="135" fill="#3f2819" stroke="#1a0f08" strokeWidth="2" />
        <rect x="665" y="496" width="125" height="135" fill="#3f2819" stroke="#1a0f08" strokeWidth="2" />
        {/* Desk Lamp */}
        <circle cx="388" cy="410" r="88" fill="url(#deskLampGlow)" className="pointer-events-none" />
        <rect x="366" y="464" width="32" height="8" fill="#8f6d31" />
        <path d="M382,464 L374,420 L402,402" stroke="#8f6d31" strokeWidth="4" fill="none" />
        <path d="M390,395 L418,412 L396,424 Z" fill="#b78d42" />
        {/* Vintage Typewriter */}
        <rect x="445" y="438" width="68" height="34" rx="4" fill="#272c33" stroke="#111417" strokeWidth="2" />
        <rect x="457" y="418" width="44" height="22" fill="#e5dec9" />
        {/* Rotary Phone */}
        <rect x="615" y="446" width="46" height="26" rx="4" fill="#1e2024" />
        <path d="M610,442 Q638,426 666,442" stroke="#1e2024" strokeWidth="8" strokeLinecap="round" fill="none" />
        <circle cx="638" cy="459" r="9" fill="#d1d5db" opacity="0.7" />
        {/* Decoy coffee mug */}
        <rect x="572" y="452" width="20" height="20" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
      </g>

      {/* ================================================================= */}
      {/* 11 INTERACTIVE HIDDEN OBJECTS (Coordinates match rooms.js 100%)    */}
      {/* ================================================================= */}

      {/* 1. Red Case Dossier (545, 495) */}
      <HiddenObject
        obj={objectMap['case-dossier']}
        isFound={foundIds.has('case-dossier')}
        isHinted={hintedId === 'case-dossier'}
        onFind={onFind}
      >
        <g transform="translate(545, 495) rotate(-6)">
          <rect x="-26" y="-14" width="52" height="28" rx="2" fill="#8f292e" stroke="#3b0e11" strokeWidth="1.8" />
          <rect x="-18" y="-8" width="36" height="8" fill="#e8dcc4" />
          <text x="-13" y="-2" fill="#8f292e" fontSize="6" fontWeight="bold">
            TOP SECRET
          </text>
        </g>
      </HiddenObject>

      {/* 2. Brass Detective Badge (970, 395) */}
      <HiddenObject
        obj={objectMap['detective-badge']}
        isFound={foundIds.has('detective-badge')}
        isHinted={hintedId === 'detective-badge'}
        onFind={onFind}
      >
        <g transform="translate(970, 395)">
          <path d="M0,-15 L12,-8 L10,8 L0,16 L-10,8 L-12,-8 Z" fill="#d4a853" stroke="#5c4010" strokeWidth="2" />
          <circle cx="0" cy="0" r="5" fill="#9c742b" />
        </g>
      </HiddenObject>

      {/* 3. Audio Cassette Tape (405, 448) */}
      <HiddenObject
        obj={objectMap['cassette-tape']}
        isFound={foundIds.has('cassette-tape')}
        isHinted={hintedId === 'cassette-tape'}
        onFind={onFind}
      >
        <g transform="translate(405, 448) rotate(10)">
          <rect x="-18" y="-11" width="36" height="22" rx="2" fill="#2d333b" stroke="#0f1215" strokeWidth="1.5" />
          <rect x="-14" y="-7" width="28" height="10" fill="#e5d7be" />
          <circle cx="-7" cy="2" r="3" fill="#e5e7eb" />
          <circle cx="7" cy="2" r="3" fill="#e5e7eb" />
        </g>
      </HiddenObject>

      {/* 4. Fingerprint Brush (242, 355) */}
      <HiddenObject
        obj={objectMap['fingerprint-brush']}
        isFound={foundIds.has('fingerprint-brush')}
        isHinted={hintedId === 'fingerprint-brush'}
        onFind={onFind}
      >
        <g transform="translate(242, 355) rotate(-30)">
          <rect x="-2.5" y="-6" width="5" height="24" rx="2" fill="#1e242b" />
          <path d="M-8,-6 L8,-6 L5,-18 L-5,-18 Z" fill="#d6cbb4" stroke="#6d6454" strokeWidth="1.2" />
        </g>
      </HiddenObject>

      {/* 5. Vintage Matchbook (695, 620) */}
      <HiddenObject
        obj={objectMap['matchbook']}
        isFound={foundIds.has('matchbook')}
        isHinted={hintedId === 'matchbook'}
        onFind={onFind}
      >
        <g transform="translate(695, 620) rotate(18)">
          <rect x="-14" y="-9" width="28" height="18" rx="1.5" fill="#9e2a2b" stroke="#3b0d0d" strokeWidth="1.5" />
          <rect x="-10" y="-5" width="20" height="7" fill="#f1d38a" />
        </g>
      </HiddenObject>

      {/* 6. Gold Cufflink (1090, 545) */}
      <HiddenObject
        obj={objectMap['gold-cufflink']}
        isFound={foundIds.has('gold-cufflink')}
        isHinted={hintedId === 'gold-cufflink'}
        onFind={onFind}
      >
        <g transform="translate(1090, 545)">
          <rect x="-9" y="-9" width="18" height="18" rx="3" fill="#e5b85b" stroke="#61430d" strokeWidth="1.8" />
          <rect x="-4" y="-4" width="8" height="8" fill="#1f1712" />
        </g>
      </HiddenObject>

      {/* 7. Midnight Train Ticket (175, 270) */}
      <HiddenObject
        obj={objectMap['train-ticket']}
        isFound={foundIds.has('train-ticket')}
        isHinted={hintedId === 'train-ticket'}
        onFind={onFind}
      >
        <g transform="translate(175, 270) rotate(-10)">
          <rect x="-20" y="-10" width="40" height="20" rx="2" fill="#e5c88f" stroke="#755926" strokeWidth="1.5" />
          <line x1="-12" y1="-3" x2="12" y2="-3" stroke="#523b15" strokeWidth="1.8" />
          <line x1="-12" y1="3" x2="6" y2="3" stroke="#523b15" strokeWidth="1.5" />
        </g>
      </HiddenObject>

      {/* 8. Leather Wallet (225, 565) */}
      <HiddenObject
        obj={objectMap['leather-wallet']}
        isFound={foundIds.has('leather-wallet')}
        isHinted={hintedId === 'leather-wallet'}
        onFind={onFind}
      >
        <g transform="translate(225, 565) rotate(8)">
          <rect x="-20" y="-12" width="40" height="24" rx="3" fill="#6e3e22" stroke="#241208" strokeWidth="2" />
          <line x1="-16" y1="-8" x2="16" y2="-8" stroke="#965e3a" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="6" y="-4" width="12" height="8" rx="1" fill="#82a874" />
        </g>
      </HiddenObject>

      {/* 9. 35mm Film Roll (945, 230) */}
      <HiddenObject
        obj={objectMap['film-roll']}
        isFound={foundIds.has('film-roll')}
        isHinted={hintedId === 'film-roll'}
        onFind={onFind}
      >
        <g transform="translate(945, 230)">
          <rect x="-10" y="-13" width="20" height="26" rx="2" fill="#d97706" stroke="#451a03" strokeWidth="1.8" />
          <rect x="-11" y="-14" width="22" height="5" fill="#1f2937" />
          <rect x="-4" y="-18" width="8" height="4" fill="#9ca3af" />
          <path d="M10,-8 L22,-8 L22,6 L10,6" fill="#4b3621" />
        </g>
      </HiddenObject>

      {/* 10. Globe Paperweight (748, 462) */}
      <HiddenObject
        obj={objectMap['brass-paperweight']}
        isFound={foundIds.has('brass-paperweight')}
        isHinted={hintedId === 'brass-paperweight'}
        onFind={onFind}
      >
        <g transform="translate(748, 462)">
          <circle cx="0" cy="0" r="13" fill="#3a6b7c" stroke="#c79a46" strokeWidth="2.5" />
          <path d="M-8,-4 Q0,-10 8,-4" stroke="#7fb3c4" strokeWidth="2" fill="none" />
          <rect x="-9" y="10" width="18" height="5" rx="1" fill="#9c742b" />
        </g>
      </HiddenObject>

      {/* 11. Safe Combination Note (698, 172) */}
      <HiddenObject
        obj={objectMap['safe-note']}
        isFound={foundIds.has('safe-note')}
        isHinted={hintedId === 'safe-note'}
        onFind={onFind}
      >
        <g transform="translate(698, 172) rotate(12)">
          <rect x="-14" y="-10" width="28" height="20" rx="1.5" fill="#f3e9d2" stroke="#7a684b" strokeWidth="1.5" />
          <text x="-10" y="3" fill="#9e2a2b" fontSize="8" fontFamily="monospace" fontWeight="bold">
            14-08
          </text>
        </g>
      </HiddenObject>

      <DustMotes motes={MOTES} />
    </g>
  );
}
