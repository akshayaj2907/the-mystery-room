import React from 'react';
import { DustMotes, HiddenObject } from './SceneHelpers';

const MOTES = [
  { x: 380, y: 220, r: 1.8 },
  { x: 455, y: 185, r: 2.2 },
  { x: 525, y: 260, r: 1.6 },
  { x: 635, y: 170, r: 2.0 },
  { x: 750, y: 245, r: 1.5 },
  { x: 690, y: 340, r: 1.8 },
];

export default function Room2Library({ objectMap, foundIds, hintedId, onFind }) {
  return (
    <g>
      <defs>
        <linearGradient id="libWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121821" />
          <stop offset="65%" stopColor="#1b242c" />
          <stop offset="100%" stopColor="#13161b" />
        </linearGradient>
        <radialGradient id="bankerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(104, 211, 145, 0.35)" />
          <stop offset="100%" stopColor="rgba(104, 211, 145, 0)" />
        </radialGradient>
        <radialGradient id="hearthGlow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="rgba(245, 130, 50, 0.48)" />
          <stop offset="100%" stopColor="rgba(245, 130, 50, 0)" />
        </radialGradient>
      </defs>

      {/* Dark wainscoted library walls */}
      <rect x="0" y="0" width="1200" height="720" fill="url(#libWall)" />
      <rect x="0" y="530" width="1200" height="190" fill="#231914" />

      {/* Persian Rug */}
      <ellipse cx="600" cy="645" rx="420" ry="58" fill="#4f1c23" stroke="#855a30" strokeWidth="4" />
      <ellipse cx="600" cy="645" rx="370" ry="44" fill="none" stroke="#c09653" strokeWidth="2" strokeDasharray="10 6" opacity="0.6" />

      {/* Arched Gothic Window (Center-Left) */}
      <g>
        <path d="M390,340 L390,145 Q475,55 560,145 L560,340 Z" fill="#0d1729" stroke="#2d2018" strokeWidth="12" />
        <line x1="475" y1="98" x2="475" y2="340" stroke="#2d2018" strokeWidth="5" />
        <line x1="390" y1="210" x2="560" y2="210" stroke="#2d2018" strokeWidth="5" />
        <line x1="390" y1="275" x2="560" y2="275" stroke="#2d2018" strokeWidth="5" />
        {/* Lightning flash / moonlight silhouette */}
        <path d="M430,140 L445,175 L435,180 L452,215" stroke="#9fc5f8" strokeWidth="2" fill="none" opacity="0.4" />
        {/* Velvet Drapes */}
        <path d="M362,88 Q398,210 385,360 L355,360 L355,88 Z" fill="#451923" stroke="#230b11" strokeWidth="2" />
        <path d="M588,88 Q552,210 565,360 L595,360 L595,88 Z" fill="#451923" stroke="#230b11" strokeWidth="2" />
      </g>

      {/* Left Towering Mahogany Bookcase */}
      <g>
        <rect x="45" y="75" width="245" height="470" fill="#2e1d14" stroke="#160d08" strokeWidth="3" />
        {[155, 250, 345, 440].map((y, row) => (
          <g key={`lbook-${row}`}>
            <rect x="55" y={y} width="225" height="12" fill="#422a1d" />
            {/* Books on each shelf */}
            {Array.from({ length: 12 }).map((_, bi) => {
              const colors = ['#6b2730', '#2a4d3e', '#59422c', '#35435e', '#78512b', '#4b3347'];
              const h = 42 + ((bi * 7 + row * 5) % 24);
              return (
                <rect
                  key={bi}
                  x={62 + bi * 17}
                  y={y - h}
                  width="14"
                  height={h}
                  rx="1"
                  fill={colors[(bi + row) % colors.length]}
                  stroke="#18100c"
                  strokeWidth="1"
                />
              );
            })}
          </g>
        ))}
        {/* Rolling Library Ladder */}
        <line x1="230" y1="68" x2="275" y2="545" stroke="#66452e" strokeWidth="7" />
        <line x1="268" y1="68" x2="313" y2="545" stroke="#66452e" strokeWidth="7" />
        {[130, 195, 260, 325, 390, 455].map((ry, i) => (
          <line key={i} x1={234 + i * 7} y1={ry} x2={272 + i * 7} y2={ry} stroke="#7c563a" strokeWidth="5" />
        ))}
      </g>

      {/* Fireplace & Portrait (Center-Right) */}
      <g>
        {/* Framed Oil Painting */}
        <rect x="752" y="95" width="156" height="124" fill="#2c2119" stroke="#9e7a3c" strokeWidth="6" />
        <rect x="768" y="110" width="124" height="94" fill="#1e2430" />
        <circle cx="830" cy="145" r="18" fill="#a88b73" opacity="0.65" />
        <path d="M798,200 Q830,158 862,200" fill="#3a282c" />

        {/* Fireplace Mantle */}
        <rect x="715" y="308" width="230" height="22" rx="3" fill="#463227" stroke="#1b120d" strokeWidth="2.5" />
        <rect x="735" y="330" width="190" height="205" fill="#2b201a" stroke="#160f0c" strokeWidth="2" />
        <path d="M775,535 L775,415 Q830,375 885,415 L885,535 Z" fill="#120c0a" />
        <ellipse cx="830" cy="480" rx="58" ry="45" fill="url(#hearthGlow)" />
        {/* Embers & logs */}
        <rect x="795" y="505" width="70" height="14" rx="4" fill="#3a2114" />
        <path d="M810,505 Q822,465 832,505 Q842,470 852,505 Z" fill="#e67e22" opacity="0.85" />
      </g>

      {/* Right Towering Bookcase */}
      <g>
        <rect x="975" y="75" width="185" height="470" fill="#2e1d14" stroke="#160d08" strokeWidth="3" />
        {[155, 248, 342, 438].map((y, row) => (
          <g key={`rbook-${row}`}>
            <rect x="985" y={y} width="165" height="12" fill="#422a1d" />
            {Array.from({ length: 8 }).map((_, bi) => {
              const colors = ['#384c63', '#6b2730', '#4f3a29', '#2b5444'];
              const h = 44 + ((bi * 9 + row * 4) % 20);
              return (
                <rect
                  key={bi}
                  x={992 + bi * 18}
                  y={y - h}
                  width="14"
                  height={h}
                  rx="1"
                  fill={colors[(bi + row) % colors.length]}
                  stroke="#170f0b"
                  strokeWidth="1"
                />
              );
            })}
          </g>
        ))}
      </g>

      {/* Central Mahogany Reading Table + Banker Lamp + Decoys */}
      <g>
        <rect x="345" y="482" width="355" height="22" rx="3" fill="#4e3222" stroke="#1c110b" strokeWidth="2.5" />
        <rect x="368" y="504" width="22" height="122" fill="#3b2519" stroke="#180e09" strokeWidth="2" />
        <rect x="655" y="504" width="22" height="122" fill="#3b2519" stroke="#180e09" strokeWidth="2" />
        <rect x="385" y="538" width="275" height="14" fill="#311f15" />

        {/* Green Banker's Lamp */}
        <circle cx="400" cy="450" r="90" fill="url(#bankerGlow)" className="pointer-events-none" />
        <ellipse cx="402" cy="480" rx="18" ry="6" fill="#9f7a38" />
        <rect x="399" y="438" width="6" height="42" fill="#b78d42" />
        <path d="M378,438 Q402,418 426,438 Z" fill="#2e7d57" stroke="#133d28" strokeWidth="2" />

        {/* Decoy open book & teacup on table */}
        <rect x="492" y="466" width="88" height="16" rx="2" fill="#d8ccb4" stroke="#574736" strokeWidth="1.5" />
        <line x1="536" y1="466" x2="536" y2="482" stroke="#756553" strokeWidth="2" />
        <rect x="595" y="465" width="22" height="17" rx="3" fill="#d6cbb8" stroke="#5c5144" strokeWidth="1.5" />
      </g>

      {/* Decoy Leather Armchair (Left Foreground) */}
      <g transform="translate(105, 495)">
        <rect x="10" y="15" width="88" height="92" rx="14" fill="#4f2222" stroke="#240d0d" strokeWidth="2.5" />
        <rect x="0" y="55" width="20" height="58" rx="8" fill="#5e2a2a" stroke="#240d0d" strokeWidth="2" />
        <rect x="88" y="55" width="20" height="58" rx="8" fill="#5e2a2a" stroke="#240d0d" strokeWidth="2" />
        <rect x="16" y="72" width="76" height="28" rx="6" fill="#632d2d" />
      </g>

      {/* Decoy Ornate Floor Globe (Right Foreground) */}
      <g transform="translate(970, 445)">
        <circle cx="0" cy="0" r="34" fill="#2c4e5e" stroke="#a6813e" strokeWidth="3" />
        <path d="M-24,-10 Q0,-22 24,-10 M-28,8 Q0,20 28,8" stroke="#587b65" strokeWidth="4" fill="none" />
        <path d="M-38,0 A38,38 0 0,0 38,0" fill="none" stroke="#b78d42" strokeWidth="4" />
        <line x1="0" y1="38" x2="0" y2="85" stroke="#5e3e26" strokeWidth="7" />
        <path d="M-22,95 L0,76 L22,95" stroke="#5e3e26" strokeWidth="6" fill="none" />
      </g>

      {/* ================================================================= */}
      {/* 10 INTERACTIVE HIDDEN OBJECTS (Coordinates match rooms.js 100%)    */}
      {/* ================================================================= */}

      {/* 1. Sealed Wax Letter (485, 525) */}
      <HiddenObject
        obj={objectMap['wax-letter']}
        isFound={foundIds.has('wax-letter')}
        isHinted={hintedId === 'wax-letter'}
        onFind={onFind}
      >
        <g transform="translate(485, 525) rotate(-5)">
          <rect x="-20" y="-12" width="40" height="24" rx="2" fill="#e6d6b8" stroke="#6d5c44" strokeWidth="1.5" />
          <path d="M-20,-12 L0,3 L20,-12" fill="none" stroke="#8b765b" strokeWidth="1.5" />
          <circle cx="0" cy="3" r="5.5" fill="#9e2a2b" stroke="#4d1112" strokeWidth="1" />
        </g>
      </HiddenObject>

      {/* 2. Skeleton Key (255, 315) */}
      <HiddenObject
        obj={objectMap['skeleton-key']}
        isFound={foundIds.has('skeleton-key')}
        isHinted={hintedId === 'skeleton-key'}
        onFind={onFind}
      >
        <g transform="translate(255, 315) rotate(12)">
          <circle cx="0" cy="-14" r="7" fill="none" stroke="#b8c0cc" strokeWidth="3" />
          <rect x="-1.8" y="-7" width="3.6" height="26" fill="#b8c0cc" />
          <rect x="2" y="10" width="7" height="3" fill="#b8c0cc" />
          <rect x="2" y="15" width="5" height="3" fill="#b8c0cc" />
        </g>
      </HiddenObject>

      {/* 3. Brass Compass (985, 492) */}
      <HiddenObject
        obj={objectMap['brass-compass']}
        isFound={foundIds.has('brass-compass')}
        isHinted={hintedId === 'brass-compass'}
        onFind={onFind}
      >
        <g transform="translate(985, 492)">
          <circle cx="0" cy="0" r="14" fill="#c79a46" stroke="#4f3711" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="10" fill="#efe3ca" />
          <polygon points="0,-7 3,0 0,7 -3,0" fill="#9e2a2b" />
        </g>
      </HiddenObject>

      {/* 4. Silver Bookmark (118, 242) */}
      <HiddenObject
        obj={objectMap['silver-bookmark']}
        isFound={foundIds.has('silver-bookmark')}
        isHinted={hintedId === 'silver-bookmark'}
        onFind={onFind}
      >
        <g transform="translate(118, 242) rotate(-8)">
          <path d="M-5,-18 L5,-18 L5,16 L0,10 L-5,16 Z" fill="#cfd6e0" stroke="#535d6b" strokeWidth="1.5" />
          <circle cx="0" cy="-11" r="2.2" fill="#4f6d8f" />
        </g>
      </HiddenObject>

      {/* 5. Fountain Pen (642, 472) */}
      <HiddenObject
        obj={objectMap['fountain-pen']}
        isFound={foundIds.has('fountain-pen')}
        isHinted={hintedId === 'fountain-pen'}
        onFind={onFind}
      >
        <g transform="translate(642, 472) rotate(-25)">
          <rect x="-18" y="-3" width="30" height="6" rx="2" fill="#1d222e" stroke="#d4a853" strokeWidth="1" />
          <polygon points="12,-2.5 22,0 12,2.5" fill="#d4a853" />
        </g>
      </HiddenObject>

      {/* 6. Reading Spectacles (830, 300) */}
      <HiddenObject
        obj={objectMap['spectacles']}
        isFound={foundIds.has('spectacles')}
        isHinted={hintedId === 'spectacles'}
        onFind={onFind}
      >
        <g transform="translate(830, 300)">
          <circle cx="-11" cy="0" r="8" fill="rgba(180,210,240,0.22)" stroke="#d4a853" strokeWidth="2.4" />
          <circle cx="11" cy="0" r="8" fill="rgba(180,210,240,0.22)" stroke="#d4a853" strokeWidth="2.4" />
          <path d="M-3,0 Q0,-4 3,0" stroke="#d4a853" strokeWidth="2.2" fill="none" />
        </g>
      </HiddenObject>

      {/* 7. Crystal Inkwell (372, 468) */}
      <HiddenObject
        obj={objectMap['crystal-inkwell']}
        isFound={foundIds.has('crystal-inkwell')}
        isHinted={hintedId === 'crystal-inkwell'}
        onFind={onFind}
      >
        <g transform="translate(372, 468)">
          <polygon points="-10,12 10,12 7,-6 -7,-6" fill="#4f7c9c" opacity="0.88" stroke="#182a38" strokeWidth="1.8" />
          <rect x="-5" y="-12" width="10" height="6" rx="1" fill="#b78b3c" />
        </g>
      </HiddenObject>

      {/* 8. Rolled Scroll (205, 615) */}
      <HiddenObject
        obj={objectMap['rolled-scroll']}
        isFound={foundIds.has('rolled-scroll')}
        isHinted={hintedId === 'rolled-scroll'}
        onFind={onFind}
      >
        <g transform="translate(205, 615) rotate(-14)">
          <rect x="-22" y="-7" width="44" height="14" rx="5" fill="#e5d5b5" stroke="#7d6746" strokeWidth="1.5" />
          <rect x="-3" y="-8" width="6" height="16" fill="#9e2a2b" />
        </g>
      </HiddenObject>

      {/* 9. Butterfly Pin (565, 215) */}
      <HiddenObject
        obj={objectMap['butterfly-pin']}
        isFound={foundIds.has('butterfly-pin')}
        isHinted={hintedId === 'butterfly-pin'}
        onFind={onFind}
      >
        <g transform="translate(565, 215) rotate(15)">
          <ellipse cx="-7" cy="-4" rx="7" ry="6" fill="#d97724" stroke="#421d05" strokeWidth="1.2" />
          <ellipse cx="7" cy="-4" rx="7" ry="6" fill="#d97724" stroke="#421d05" strokeWidth="1.2" />
          <ellipse cx="-5" cy="5" rx="5" ry="4" fill="#b85b14" stroke="#421d05" strokeWidth="1.2" />
          <ellipse cx="5" cy="5" rx="5" ry="4" fill="#b85b14" stroke="#421d05" strokeWidth="1.2" />
          <rect x="-1.5" y="-8" width="3" height="16" rx="1.5" fill="#1e1812" />
        </g>
      </HiddenObject>

      {/* 10. Brass Hourglass (1090, 225) */}
      <HiddenObject
        obj={objectMap['hourglass']}
        isFound={foundIds.has('hourglass')}
        isHinted={hintedId === 'hourglass'}
        onFind={onFind}
      >
        <g transform="translate(1090, 225)">
          <rect x="-11" y="-19" width="22" height="4" rx="1" fill="#c79a46" />
          <rect x="-11" y="15" width="22" height="4" rx="1" fill="#c79a46" />
          <path d="M-8,-15 L8,-15 L2,0 L8,15 L-8,15 L-2,0 Z" fill="rgba(210,235,245,0.28)" stroke="#d4a853" strokeWidth="1.8" />
          <polygon points="-6,14 6,14 0,4" fill="#e6c785" />
        </g>
      </HiddenObject>

      <DustMotes motes={MOTES} />
    </g>
  );
}
