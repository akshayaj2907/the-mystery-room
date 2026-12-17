export const ROOMS = [
  {
    id: 'forgotten-attic',
    orderNumber: 1,
    name: 'The Forgotten Attic',
    subtitle: 'Chapter I · Blackwood Estate',
    description:
      'Dusty timber rafters, cobwebbed steamer trunks, and moonlit heirlooms conceal the first clue to the Blackwood disappearance.',
    storyClue:
      'Inside the brass-bound trunk, a monogrammed key points straight toward the locked West Wing Library.',
    difficulty: 'Apprentice',
    targetTimeSeconds: 180,
    basePoints: 1500,
    palette: {
      primary: '#8f6539',
      glow: 'rgba(212, 168, 83, 0.3)',
    },
    objects: [
      { id: 'golden-key', name: 'Golden Key', hintClue: 'Glinting near the timber post on the left.', x: 145, y: 270, radius: 42 },
      { id: 'pocket-watch', name: 'Pocket Watch', hintClue: 'Dangling beside the dusty grandfather clock.', x: 1050, y: 295, radius: 42 },
      { id: 'red-book', name: 'Red Book', hintClue: 'Tucked among old volumes on the crate stack.', x: 325, y: 452, radius: 44 },
      { id: 'magnifying-glass', name: 'Magnifying Glass', hintClue: 'Resting on the slatted floorboards toward the foreground.', x: 540, y: 632, radius: 44 },
      { id: 'blue-vase', name: 'Blue Vase', hintClue: 'Standing silently on the wooden shelf under the rafters.', x: 422, y: 245, radius: 44 },
      { id: 'old-photograph', name: 'Old Photograph', hintClue: 'Pinned near the cracked vanity mirror on the right.', x: 855, y: 235, radius: 44 },
      { id: 'feather', name: 'Feather', hintClue: 'Curled softly near the attic dormer windowsill.', x: 648, y: 312, radius: 42 },
      { id: 'candle', name: 'Candle', hintClue: 'A half-melted tallow stub on the central steamer trunk.', x: 710, y: 472, radius: 42 },
      { id: 'treasure-coin', name: 'Treasure Coin', hintClue: 'An antique gold doubloon beside the rocking chair.', x: 205, y: 605, radius: 40 },
      { id: 'small-teddy-bear', name: 'Small Teddy Bear', hintClue: 'Tucked inside the open wooden toy box on the right.', x: 960, y: 562, radius: 46 },
    ],
  },
  {
    id: 'haunted-library',
    orderNumber: 2,
    name: 'The Haunted Library',
    subtitle: 'Chapter II · The West Wing',
    description:
      'Towering mahogany bookcases, glowing emerald banker lamps, and whispered drafts guard centuries of hidden correspondence.',
    storyClue:
      'The wax-sealed letter bears a chemical formula watermarked by an underground research wing.',
    difficulty: 'Investigator',
    targetTimeSeconds: 180,
    basePoints: 1750,
    palette: {
      primary: '#2f6d52',
      glow: 'rgba(82, 183, 136, 0.28)',
    },
    objects: [
      { id: 'wax-letter', name: 'Sealed Wax Letter', hintClue: 'Left open on the lower reading table shelf.', x: 485, y: 525, radius: 44 },
      { id: 'skeleton-key', name: 'Skeleton Key', hintClue: 'Hanging quietly from the rolling library ladder rung.', x: 255, y: 315, radius: 42 },
      { id: 'brass-compass', name: 'Brass Compass', hintClue: 'Near the base of the ornamental globe.', x: 985, y: 492, radius: 42 },
      { id: 'silver-bookmark', name: 'Silver Bookmark', hintClue: 'Protruding from the second tier of the left bookcase.', x: 118, y: 242, radius: 42 },
      { id: 'fountain-pen', name: 'Fountain Pen', hintClue: 'Beside the leather blotter on the mahogany table.', x: 642, y: 472, radius: 42 },
      { id: 'spectacles', name: 'Reading Spectacles', hintClue: 'Perched on the mantelpiece above the hearth.', x: 830, y: 300, radius: 44 },
      { id: 'crystal-inkwell', name: 'Crystal Inkwell', hintClue: 'Catching green lamp light on the left end of the desk.', x: 372, y: 468, radius: 42 },
      { id: 'rolled-scroll', name: 'Rolled Scroll', hintClue: 'Tucked atop the Persian rug beside the reading chair.', x: 205, y: 615, radius: 44 },
      { id: 'butterfly-pin', name: 'Butterfly Pin', hintClue: 'Pinned to the edge of the velvet window drape.', x: 565, y: 215, radius: 42 },
      { id: 'hourglass', name: 'Brass Hourglass', hintClue: 'Counting time on the upper right library shelf.', x: 1090, y: 225, radius: 44 },
    ],
  },
  {
    id: 'abandoned-laboratory',
    orderNumber: 3,
    name: 'The Abandoned Laboratory',
    subtitle: 'Chapter III · Sub-Basement B',
    description:
      'Glassware stained with forgotten reagents, a flickering phosphor terminal, and specimen cabinets conceal secret experiments.',
    storyClue:
      'The magnetic keycard and lab notebook reveal a private meeting scheduled at the Inspector’s downtown office.',
    difficulty: 'Forensic',
    targetTimeSeconds: 200,
    basePoints: 2000,
    palette: {
      primary: '#357b8c',
      glow: 'rgba(72, 202, 228, 0.25)',
    },
    objects: [
      { id: 'brass-microscope', name: 'Brass Microscope', hintClue: 'Standing ready on the central tiled workbench.', x: 505, y: 425, radius: 46 },
      { id: 'blue-elixir', name: 'Vial of Blue Elixir', hintClue: 'Glowing faintly in the test tube rack on the left bench.', x: 265, y: 440, radius: 42 },
      { id: 'stethoscope', name: 'Copper Stethoscope', hintClue: 'Draped over the steel cabinet handle on the right.', x: 965, y: 390, radius: 44 },
      { id: 'floppy-disk', name: 'Vintage Floppy Disk', hintClue: 'Resting right beside the glowing green CRT monitor.', x: 825, y: 465, radius: 42 },
      { id: 'rubber-stamp', name: 'Confidential Stamp', hintClue: 'On the lower drawer shelf under the center bench.', x: 600, y: 585, radius: 42 },
      { id: 'cracked-beaker', name: 'Cracked Beaker', hintClue: 'Perched on the high glass apothecary shelf.', x: 355, y: 198, radius: 42 },
      { id: 'brass-weights', name: 'Brass Scale Weights', hintClue: 'Lined up near the floorboards by the wooden crate.', x: 165, y: 615, radius: 42 },
      { id: 'specimen-jar', name: 'Specimen Jar', hintClue: 'Stored behind the upper right specimen cabinet.', x: 1085, y: 245, radius: 44 },
      { id: 'lab-notebook', name: 'Leather Lab Notebook', hintClue: 'Open near the chalkboard on the left side.', x: 122, y: 448, radius: 44 },
      { id: 'brass-calipers', name: 'Brass Calipers', hintClue: 'Hanging on the pegboard tool rack.', x: 650, y: 245, radius: 42 },
      { id: 'keycard-badge', name: 'Security Keycard', hintClue: 'Dropped near the coiled floor cables on the right.', x: 920, y: 622, radius: 42 },
    ],
  },
  {
    id: 'detective-office',
    orderNumber: 4,
    name: "The Detective's Office",
    subtitle: 'Chapter IV · Precinct 9',
    description:
      'Rain hammers the venetian blinds while red-string evidence boards, rotary phones, and locked cabinets guard the missing dossier.',
    storyClue:
      'The safe combination note unlocks the final destination: Lord Blackwood’s hidden hilltop sanctuary.',
    difficulty: 'Inspector',
    targetTimeSeconds: 200,
    basePoints: 2250,
    palette: {
      primary: '#9e5c34',
      glow: 'rgba(224, 159, 62, 0.28)',
    },
    objects: [
      { id: 'case-dossier', name: 'Red Case Dossier', hintClue: 'Half-hidden beneath papers on the oak desk.', x: 545, y: 495, radius: 44 },
      { id: 'detective-badge', name: 'Brass Detective Badge', hintClue: 'Gleaming on the corner of the filing cabinet.', x: 970, y: 395, radius: 40 },
      { id: 'cassette-tape', name: 'Audio Cassette Tape', hintClue: 'Resting near the desk lamp and typewriter.', x: 405, y: 448, radius: 42 },
      { id: 'fingerprint-brush', name: 'Fingerprint Brush', hintClue: 'Beside the evidence photographs on the corkboard tray.', x: 242, y: 355, radius: 42 },
      { id: 'matchbook', name: 'Vintage Matchbook', hintClue: 'Dropped near the wooden wastebasket by the desk.', x: 695, y: 620, radius: 40 },
      { id: 'gold-cufflink', name: 'Gold Cufflink', hintClue: 'Shining faintly near the trench coat stand.', x: 1090, y: 545, radius: 40 },
      { id: 'train-ticket', name: 'Midnight Train Ticket', hintClue: 'Pinned to the lower corner of the evidence board.', x: 175, y: 270, radius: 42 },
      { id: 'leather-wallet', name: 'Leather Wallet', hintClue: 'Resting on the slatted chair seat on the left.', x: 225, y: 565, radius: 44 },
      { id: 'film-roll', name: '35mm Film Roll', hintClue: 'Perched on top of the tall steel filing cabinet.', x: 945, y: 230, radius: 42 },
      { id: 'brass-paperweight', name: 'Globe Paperweight', hintClue: 'Holding down notes on the right side of the desk.', x: 748, y: 462, radius: 42 },
      { id: 'safe-note', name: 'Safe Combination Note', hintClue: 'Tucked into the frame of the wall pendulum clock.', x: 698, y: 172, radius: 42 },
    ],
  },
  {
    id: 'secret-mansion',
    orderNumber: 5,
    name: 'The Secret Mansion',
    subtitle: 'Finale · The Crimson Salon',
    description:
      'Beneath crystal chandeliers, gilded portraits, and marble arches, twelve priceless relics hold the final truth of the estate.',
    storyClue:
      'All twelve heirlooms assemble into the Blackwood Cipher—the estate’s long-lost fortune is yours to claim!',
    difficulty: 'Master Sleuth',
    targetTimeSeconds: 220,
    basePoints: 2500,
    palette: {
      primary: '#8a2b3b',
      glow: 'rgba(212, 168, 83, 0.35)',
    },
    objects: [
      { id: 'emerald-necklace', name: 'Emerald Necklace', hintClue: 'Draped subtly along the gilded curio cabinet.', x: 1015, y: 315, radius: 44 },
      { id: 'jeweled-egg', name: 'Jeweled Fabergé Egg', hintClue: 'Displayed on the marble fireplace mantel.', x: 600, y: 342, radius: 42 },
      { id: 'silver-goblet', name: 'Silver Goblet', hintClue: 'Resting on the polished grand piano corner.', x: 155, y: 412, radius: 44 },
      { id: 'ivory-chess-queen', name: 'Ivory Chess Queen', hintClue: 'Standing near the tufted velvet settee armrest.', x: 432, y: 515, radius: 42 },
      { id: 'cameo-brooch', name: 'Cameo Brooch', hintClue: 'Pinned against the crimson velvet curtain folds.', x: 295, y: 245, radius: 42 },
      { id: 'hand-mirror', name: 'Ornate Hand Mirror', hintClue: 'Lying on the checkerboard marble floor.', x: 762, y: 625, radius: 44 },
      { id: 'velvet-mask', name: 'Masquerade Mask', hintClue: 'Hanging gently from the crystal chandelier arm.', x: 585, y: 152, radius: 44 },
      { id: 'pearl-earring', name: 'Pearl Earring', hintClue: 'Glinting near the crimson rug fringe on the left.', x: 248, y: 618, radius: 40 },
      { id: 'ruby-ring', name: 'Ruby Signet Ring', hintClue: 'Nested inside the open velvet cushion by the hearth.', x: 525, y: 472, radius: 40 },
      { id: 'porcelain-figurine', name: 'Porcelain Figurine', hintClue: 'Tucked on the middle shelf of the right display case.', x: 1068, y: 448, radius: 44 },
      { id: 'music-box', name: 'Antique Music Box', hintClue: 'Sitting on the carved mahogany side table.', x: 865, y: 498, radius: 44 },
      { id: 'crest-signet', name: 'Blackwood Wax Crest', hintClue: 'Mounted beneath the large gilded portrait frame.', x: 842, y: 262, radius: 42 },
    ],
  },
];

export const ROOM_MAP = Object.fromEntries(ROOMS.map((room) => [room.id, room]));

/**
 * Deterministic daily mystery room based on YYYY-MM-DD local date.
 */
export function getDailyChallengeRoom(date = new Date()) {
  const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % 100000;
  }
  const index = hash % ROOMS.length;
  return {
    dateKey: key,
    room: ROOMS[index],
  };
}
