import React from 'react';
import { DustMotes, HiddenObject } from './SceneHelpers';

const MOTES = [
  { x: 540, y: 180, r: 2.2 },
  { x: 585, y: 240, r: 1.5 },
  { x: 635, y: 210, r: 2.5 },
  { x: 615, y: 310, r: 1.8 },
  { x: 525, y: 350, r: 2.0 },
  { x: 675, y: 390, r: 1.6 },
  { x: 460, y: 290, r: 1.4 },
  { x: 740, y: 260, r: 2.0 },
];

export default function Room1Attic({ objectMap, foundIds, hintedId, onFind }) {
  return (
    <g>
      <defs>
        <linearGradient id="atticWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16141d" />
          <stop offset="55%" stopColor="#261e1a" />
          <stop offset="100%" stopColor="#1a1412" />
        </linearGradient>
        <linearGradient id="atticFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e2119" />
          <stop offset="100%" stopColor="#160f0b" />
        </linearGradient>
        <linearGradient id="moonBeam" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="rgba(186, 214, 247, 0.24)" />
          <stop offset="65%" stopColor="rgba(186, 214, 247, 0.08)" />
          <stop offset="100%" stopColor="rgba(186, 214, 247, 0)" />
        </linearGradient>
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(245, 179, 73, 0.45)" />
          <stop offset="100%" stopColor="rgba(245, 179, 73, 0)" />
        </radialGradient>
      </defs>

      {/* Slanted attic walls & roof planks */}
      <rect x="0" y="0" width="1200" height="720" fill="url(#atticWall)" />
      {/* Roof slope shadows */}
      <polygon points="0,0 330,0 0,240" fill="#0d0b10" opacity="0.85" />
      <polygon points="1200,0 870,0 1200,240" fill="#0d0b10" opacity="0.85" />

      {/* Horizontal attic wall boards */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={`wb-${i}`}
          x1="0"
          y1={50 + i * 44}
          x2="1200"
          y2={50 + i * 44}
          stroke="#130e0c"
          strokeWidth="2"
          opacity="0.6"
        />
      ))}

      {/* Wooden rafters */}
      <polygon points="140,0 190,0 80,540 35,540" fill="#3a281d" stroke="#1b120d" strokeWidth="2" />
      <polygon points="1060,0 1010,0 1120,540 1165,540" fill="#3a281d" stroke="#1b120d" strokeWidth="2" />
      <rect x="0" y="95" width="1200" height="22" fill="#2f2017" stroke="#170f0a" strokeWidth="2" />

      {/* Cobwebs in upper corners */}
      <g stroke="#9ca3af" strokeWidth="1" opacity="0.25" fill="none">
        <path d="M0,20 Q70,45 120,10 M0,55 Q55,70 95,25 M20,0 Q60,60 110,95 M0,0 L125,95 M0,0 L65,125" />
        <path d="M1200,25 Q1120,45 1075,15 M1200,65 Q1135,75 1095,30 M1200,0 L1080,105 M1200,0 L1140,130" />
      </g>

      {/* Round Dormer Window with Night Sky & Moon */}
      <g>
        <circle cx="600" cy="195" r="102" fill="#0b1324" stroke="#3c2a1e" strokeWidth="14" />
        <circle cx="600" cy="195" r="88" fill="#101e36" />
        {/* Moon & stars */}
        <circle cx="635" cy="162" r="22" fill="#e6edf7" opacity="0.88" />
        <circle cx="642" cy="157" r="18" fill="#101e36" />
        <circle cx="555" cy="155" r="1.8" fill="#fff" opacity="0.7" />
        <circle cx="578" cy="135" r="1.4" fill="#fff" opacity="0.6" />
        <circle cx="545" cy="200" r="1.5" fill="#fff" opacity="0.5" />
        {/* Window muntins */}
        <line x1="600" y1="100" x2="600" y2="290" stroke="#3c2a1e" strokeWidth="7" />
        <line x1="505" y1="195" x2="695" y2="195" stroke="#3c2a1e" strokeWidth="7" />
        {/* Dormer windowsill */}
        <rect x="495" y="294" width="210" height="22" rx="3" fill="#463124" stroke="#1c120c" strokeWidth="2" />
      </g>

      {/* Moonlight beam across attic */}
      <polygon points="512,230 688,230 850,720 350,720" fill="url(#moonBeam)" className="pointer-events-none" />

      {/* Floorboards */}
      <rect x="0" y="535" width="1200" height="185" fill="url(#atticFloor)" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={`fl-${i}`}
          x1="0"
          y1={552 + i * 24}
          x2="1200"
          y2={552 + i * 24}
          stroke="#100a07"
          strokeWidth="2"
        />
      ))}
      <line x1="220" y1="535" x2="110" y2="720" stroke="#120c09" strokeWidth="2" opacity="0.7" />
      <line x1="440" y1="535" x2="395" y2="720" stroke="#120c09" strokeWidth="2" opacity="0.7" />
      <line x1="640" y1="535" x2="660" y2="720" stroke="#120c09" strokeWidth="2" opacity="0.7" />
      <line x1="860" y1="535" x2="945" y2="720" stroke="#120c09" strokeWidth="2" opacity="0.7" />

      {/* Left Wooden Wall Shelf (with Blue Vase target + Decoys) */}
      <g>
        <rect x="330" y="268" width="145" height="14" rx="2" fill="#4d3526" stroke="#1e130c" strokeWidth="2" />
        <polygon points="348,282 364,282 348,308" fill="#352319" />
        <polygon points="455,282 439,282 455,308" fill="#352319" />
        {/* Decoy jars & tin on shelf */}
        <rect x="348" y="228" width="24" height="40" rx="4" fill="#5e6b58" opacity="0.75" stroke="#242921" strokeWidth="1.5" />
        <rect x="352" y="222" width="16" height="7" fill="#7c5b41" />
        <rect x="382" y="242" width="20" height="26" rx="2" fill="#7a4c32" stroke="#2b190e" strokeWidth="1.5" />
      </g>

      {/* Left Timber Post & Coat Hook + Decoy Hanging Lantern */}
      <rect x="112" y="117" width="38" height="430" fill="#3f2b1e" stroke="#1a110b" strokeWidth="2" />
      {/* Decoy Oil Lantern on left floor */}
      <circle cx="170" cy="485" r="70" fill="url(#lanternGlow)" className="pointer-events-none" />
      <g transform="translate(152, 468)">
        <rect x="4" y="10" width="28" height="38" rx="4" fill="#3c3024" stroke="#1a140f" strokeWidth="2" />
        <rect x="9" y="16" width="18" height="24" rx="2" fill="#f5b349" opacity="0.75" />
        <path d="M8,10 Q18,-6 28,10" fill="none" stroke="#5b4938" strokeWidth="3" />
      </g>

      {/* Decoy Wooden Rocking Chair on left */}
      <g transform="translate(145, 395)" opacity="0.9">
        <path d="M18,20 L25,115 M72,15 L70,112" stroke="#473021" strokeWidth="7" strokeLinecap="round" />
        <rect x="20" y="25" width="54" height="58" rx="4" fill="#372418" stroke="#180f0a" strokeWidth="2" />
        <rect x="14" y="105" width="76" height="12" rx="3" fill="#4f3525" />
        <path d="M12,155 Q52,175 98,155" fill="none" stroke="#3f2a1d" strokeWidth="7" strokeLinecap="round" />
        <line x1="25" y1="115" x2="22" y2="155" stroke="#3f2a1d" strokeWidth="5" />
        <line x1="78" y1="115" x2="82" y2="155" stroke="#3f2a1d" strokeWidth="5" />
      </g>

      {/* Stacked Wooden Crates & Cardboard Boxes (Left-Center) */}
      <g>
        {/* Bottom large crate */}
        <rect x="255" y="470" width="145" height="92" fill="#513826" stroke="#22160e" strokeWidth="2.5" />
        <line x1="255" y1="470" x2="400" y2="562" stroke="#362417" strokeWidth="4" />
        <line x1="400" y1="470" x2="255" y2="562" stroke="#362417" strokeWidth="4" />
        <rect x="268" y="482" width="119" height="68" fill="none" stroke="#2d1d12" strokeWidth="2" />
        {/* Upper box */}
        <rect x="275" y="405" width="105" height="65" fill="#634530" stroke="#24170f" strokeWidth="2" />
        <rect x="295" y="425" width="40" height="14" fill="#d7c7aa" opacity="0.65" />
        {/* Decoy books stacked on crate */}
        <rect x="342" y="445" width="52" height="14" rx="2" fill="#3a4c3e" stroke="#18211a" strokeWidth="1.5" />
        <rect x="346" y="432" width="46" height="13" rx="2" fill="#5c4738" stroke="#1e1510" strokeWidth="1.5" />
      </g>

      {/* Decoy Violin leaning against crates */}
      <g transform="translate(415, 420) rotate(14)">
        <ellipse cx="22" cy="80" rx="20" ry="26" fill="#61331c" stroke="#241108" strokeWidth="2" />
        <ellipse cx="22" cy="54" rx="15" ry="18" fill="#61331c" stroke="#241108" strokeWidth="2" />
        <rect x="19" y="5" width="6" height="45" fill="#2a150b" />
        <line x1="22" y1="10" x2="22" y2="95" stroke="#d4a853" strokeWidth="1" opacity="0.7" />
      </g>

      {/* Central Brass-Bound Steamer Trunk */}
      <g>
        <rect x="520" y="488" width="235" height="118" rx="6" fill="#3b261b" stroke="#170f0b" strokeWidth="3" />
        <rect x="520" y="488" width="235" height="32" rx="5" fill="#4b3123" stroke="#170f0b" strokeWidth="2.5" />
        {/* Leather straps & brass rivets */}
        <rect x="562" y="488" width="16" height="118" fill="#24160f" />
        <rect x="698" y="488" width="16" height="118" fill="#24160f" />
        <rect x="625" y="512" width="26" height="22" rx="3" fill="#b78b3c" stroke="#3f2d11" strokeWidth="2" />
        <circle cx="638" cy="523" r="3" fill="#1b140d" />
        {/* Decoy folded quilt & dusty globe beside trunk */}
        <ellipse cx="490" cy="560" rx="28" ry="28" fill="#3f525a" stroke="#1d272b" strokeWidth="2" />
        <path d="M468,546 Q490,560 512,546 M464,565 Q490,575 516,565" stroke="#6c826e" strokeWidth="3" fill="none" />
        <path d="M465,588 L515,588" stroke="#856333" strokeWidth="4" />
      </g>

      {/* Cracked Standing Vanity Mirror (Right-Center) */}
      <g>
        <rect x="772" y="192" width="118" height="248" rx="58" fill="#4b3425" stroke="#1f140d" strokeWidth="4" />
        <rect x="786" y="206" width="90" height="220" rx="46" fill="#2a3342" stroke="#9d7b41" strokeWidth="2" />
        <path d="M798,255 L845,216 M812,330 L868,282" stroke="rgba(255,255,255,0.14)" strokeWidth="6" />
        <path d="M845,295 L815,345 L830,378" stroke="#93a3b8" strokeWidth="1.5" fill="none" opacity="0.6" />
      </g>

      {/* Grandfather Clock (Far Right) */}
      <g>
        <rect x="975" y="175" width="98" height="378" rx="8" fill="#332016" stroke="#160d08" strokeWidth="3" />
        <circle cx="1024" cy="235" r="36" fill="#d9ccb4" stroke="#7d5c2a" strokeWidth="4" />
        <circle cx="1024" cy="235" r="3" fill="#1b140d" />
        <line x1="1024" y1="235" x2="1024" y2="212" stroke="#1b140d" strokeWidth="2.5" />
        <line x1="1024" y1="235" x2="1040" y2="245" stroke="#1b140d" strokeWidth="2" />
        {/* Pendulum glass case */}
        <rect x="996" y="290" width="56" height="175" fill="#1b130e" stroke="#6d5127" strokeWidth="2" />
        <line x1="1024" y1="295" x2="1014" y2="415" stroke="#a6813e" strokeWidth="3" />
        <circle cx="1014" cy="422" r="14" fill="#b78b3c" />
      </g>

      {/* Open Wooden Toy Box (Bottom Right) */}
      <g>
        <rect x="870" y="535" width="175" height="90" fill="#4f3727" stroke="#1d130d" strokeWidth="2.5" />
        <polygon points="870,535 900,502 1068,502 1045,535" fill="#38251a" stroke="#1d130d" strokeWidth="2" />
        {/* Decoy wooden blocks inside box */}
        <rect x="895" y="548" width="26" height="26" fill="#7c4238" stroke="#2a1612" strokeWidth="1.5" />
        <rect x="915" y="562" width="24" height="24" fill="#4f6b5b" stroke="#1b2620" strokeWidth="1.5" />
      </g>

      {/* Decoy Foreground Rag Rug & Rolled Carpet */}
      <ellipse cx="620" cy="665" rx="225" ry="38" fill="#47282b" stroke="#2b1719" strokeWidth="3" opacity="0.88" />
      <ellipse cx="620" cy="665" rx="195" ry="26" fill="none" stroke="#856333" strokeWidth="2" strokeDasharray="8 6" opacity="0.65" />

      {/* ================================================================= */}
      {/* 10 INTERACTIVE HIDDEN OBJECTS (Coordinates match rooms.js 100%)    */}
      {/* ================================================================= */}

      {/* 1. Golden Key (145, 270) */}
      <HiddenObject
        obj={objectMap['golden-key']}
        isFound={foundIds.has('golden-key')}
        isHinted={hintedId === 'golden-key'}
        onFind={onFind}
      >
        <g transform="translate(145, 270) rotate(16)">
          <circle cx="0" cy="-14" r="8" fill="none" stroke="#dfb55e" strokeWidth="3.5" />
          <circle cx="0" cy="-14" r="3" fill="#dfb55e" />
          <rect x="-2" y="-6" width="4" height="26" rx="1.5" fill="#dfb55e" />
          <rect x="2" y="10" width="7" height="3.5" fill="#dfb55e" />
          <rect x="2" y="16" width="5" height="3.5" fill="#dfb55e" />
        </g>
      </HiddenObject>

      {/* 2. Pocket Watch (1050, 295) */}
      <HiddenObject
        obj={objectMap['pocket-watch']}
        isFound={foundIds.has('pocket-watch')}
        isHinted={hintedId === 'pocket-watch'}
        onFind={onFind}
      >
        <g transform="translate(1050, 295)">
          <path d="M-8,-28 Q0,-40 8,-28" fill="none" stroke="#c89d4c" strokeWidth="2" />
          <rect x="-3" y="-22" width="6" height="6" fill="#d4a853" />
          <circle cx="0" cy="0" r="15" fill="#d4a853" stroke="#5b4116" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="11" fill="#efe3c8" />
          <line x1="0" y1="0" x2="0" y2="-7" stroke="#221912" strokeWidth="1.8" />
          <line x1="0" y1="0" x2="6" y2="3" stroke="#221912" strokeWidth="1.5" />
        </g>
      </HiddenObject>

      {/* 3. Red Book (325, 452) */}
      <HiddenObject
        obj={objectMap['red-book']}
        isFound={foundIds.has('red-book')}
        isHinted={hintedId === 'red-book'}
        onFind={onFind}
      >
        <g transform="translate(325, 452) rotate(-8)">
          <rect x="-22" y="-12" width="44" height="24" rx="2" fill="#8b2630" stroke="#360c11" strokeWidth="2" />
          <rect x="-22" y="-12" width="8" height="24" rx="2" fill="#681921" />
          <line x1="-10" y1="-6" x2="14" y2="-6" stroke="#d4a853" strokeWidth="1.5" />
          <line x1="-10" y1="0" x2="10" y2="0" stroke="#d4a853" strokeWidth="1.2" />
        </g>
      </HiddenObject>

      {/* 4. Magnifying Glass (540, 632) */}
      <HiddenObject
        obj={objectMap['magnifying-glass']}
        isFound={foundIds.has('magnifying-glass')}
        isHinted={hintedId === 'magnifying-glass'}
        onFind={onFind}
      >
        <g transform="translate(540, 632) rotate(-32)">
          <rect x="-3" y="10" width="6" height="24" rx="2" fill="#693e22" stroke="#241309" strokeWidth="1.5" />
          <circle cx="0" cy="-2" r="14" fill="rgba(182, 222, 242, 0.28)" stroke="#c89e4b" strokeWidth="3.5" />
          <path d="M-7,-7 Q-2,-11 4,-7" stroke="rgba(255,255,255,0.55)" strokeWidth="2" fill="none" />
        </g>
      </HiddenObject>

      {/* 5. Blue Vase (422, 245) */}
      <HiddenObject
        obj={objectMap['blue-vase']}
        isFound={foundIds.has('blue-vase')}
        isHinted={hintedId === 'blue-vase'}
        onFind={onFind}
      >
        <g transform="translate(422, 245)">
          <path
            d="M-8,-22 L8,-22 L6,-12 C16,-4 15,18 9,23 L-9,23 C-15,18 -16,-4 -6,-12 Z"
            fill="#2c5f8a"
            stroke="#142d44"
            strokeWidth="2"
          />
          <ellipse cx="0" cy="-22" rx="8" ry="2.5" fill="#1b3e5c" />
          <path d="M-6,-2 Q0,3 6,-2" stroke="#7fb3dc" strokeWidth="1.5" fill="none" opacity="0.6" />
        </g>
      </HiddenObject>

      {/* 6. Old Photograph (855, 235) */}
      <HiddenObject
        obj={objectMap['old-photograph']}
        isFound={foundIds.has('old-photograph')}
        isHinted={hintedId === 'old-photograph'}
        onFind={onFind}
      >
        <g transform="translate(855, 235) rotate(11)">
          <rect x="-18" y="-22" width="36" height="44" rx="1.5" fill="#d9cbb0" stroke="#5d4e3b" strokeWidth="1.5" />
          <rect x="-14" y="-18" width="28" height="30" fill="#7c6c58" />
          <circle cx="0" cy="-7" r="5" fill="#463c31" />
          <path d="M-9,10 Q0,0 9,10" fill="#463c31" />
        </g>
      </HiddenObject>

      {/* 7. Feather (648, 312) */}
      <HiddenObject
        obj={objectMap['feather']}
        isFound={foundIds.has('feather')}
        isHinted={hintedId === 'feather'}
        onFind={onFind}
      >
        <g transform="translate(648, 312) rotate(-18)">
          <path
            d="M-24,4 Q-4,-12 24,-4 Q8,8 -16,6 Z"
            fill="#d9d1c5"
            stroke="#736a5e"
            strokeWidth="1.5"
          />
          <path d="M-26,6 Q0,-2 22,-4" stroke="#61564a" strokeWidth="1.8" fill="none" />
        </g>
      </HiddenObject>

      {/* 8. Candle (710, 472) */}
      <HiddenObject
        obj={objectMap['candle']}
        isFound={foundIds.has('candle')}
        isHinted={hintedId === 'candle'}
        onFind={onFind}
      >
        <g transform="translate(710, 472)">
          <ellipse cx="0" cy="18" rx="14" ry="4" fill="#9d7b41" stroke="#3f2d11" strokeWidth="1.5" />
          <rect x="-7" y="-8" width="14" height="25" rx="2" fill="#e8dcc4" stroke="#7d6e58" strokeWidth="1.5" />
          <line x1="0" y1="-8" x2="0" y2="-13" stroke="#221912" strokeWidth="1.5" />
          <path d="M0,-24 Q5,-16 0,-12 Q-5,-16 0,-24 Z" fill="#f7b733" />
          <circle cx="0" cy="-18" r="11" fill="rgba(247, 183, 51, 0.25)" />
        </g>
      </HiddenObject>

      {/* 9. Treasure Coin (205, 605) */}
      <HiddenObject
        obj={objectMap['treasure-coin']}
        isFound={foundIds.has('treasure-coin')}
        isHinted={hintedId === 'treasure-coin'}
        onFind={onFind}
      >
        <g transform="translate(205, 605)">
          <ellipse cx="0" cy="0" rx="12" ry="9" fill="#dfae47" stroke="#6e4f13" strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="7" ry="5" fill="none" stroke="#fce29c" strokeWidth="1.2" />
        </g>
      </HiddenObject>

      {/* 10. Small Teddy Bear (960, 562) */}
      <HiddenObject
        obj={objectMap['small-teddy-bear']}
        isFound={foundIds.has('small-teddy-bear')}
        isHinted={hintedId === 'small-teddy-bear'}
        onFind={onFind}
      >
        <g transform="translate(960, 562)">
          <circle cx="-11" cy="-17" r="6" fill="#8c5a37" stroke="#361e0e" strokeWidth="1.5" />
          <circle cx="11" cy="-17" r="6" fill="#8c5a37" stroke="#361e0e" strokeWidth="1.5" />
          <ellipse cx="0" cy="7" rx="14" ry="16" fill="#9a643d" stroke="#361e0e" strokeWidth="1.8" />
          <circle cx="0" cy="-9" r="12" fill="#9a643d" stroke="#361e0e" strokeWidth="1.8" />
          <ellipse cx="0" cy="-6" rx="5" ry="4" fill="#c7956d" />
          <circle cx="-4.5" cy="-12" r="1.5" fill="#170f0a" />
          <circle cx="4.5" cy="-12" r="1.5" fill="#170f0a" />
          <circle cx="0" cy="-7" r="1.8" fill="#170f0a" />
          <circle cx="-13" cy="5" r="5" fill="#8c5a37" stroke="#361e0e" strokeWidth="1.5" />
          <circle cx="13" cy="5" r="5" fill="#8c5a37" stroke="#361e0e" strokeWidth="1.5" />
        </g>
      </HiddenObject>

      <DustMotes motes={MOTES} />
    </g>
  );
}
