export const ACHIEVEMENTS = [
  {
    id: 'first-case',
    title: 'First Case Closed',
    description: 'Complete any mystery room and uncover its hidden items.',
    icon: 'SearchCheck',
    badgeColor: 'text-antique-gold border-antique-gold/40 bg-antique-gold/10',
  },
  {
    id: 'no-hints',
    title: 'Pure Deduction',
    description: 'Solve a room without using a single hint.',
    icon: 'Eye',
    badgeColor: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10',
  },
  {
    id: 'eagle-eye',
    title: 'Eagle Eye',
    description: 'Complete an entire room with zero misclicks.',
    icon: 'Crosshair',
    badgeColor: 'text-sky-300 border-sky-500/40 bg-sky-500/10',
  },
  {
    id: 'speed-sleuth',
    title: 'Speed Sleuth',
    description: 'Solve any room in 75 seconds or less.',
    icon: 'Zap',
    badgeColor: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
  },
  {
    id: 'three-star',
    title: 'Gold Standard',
    description: 'Earn a 3-star master rating on any room.',
    icon: 'Award',
    badgeColor: 'text-yellow-300 border-yellow-500/40 bg-yellow-500/10',
  },
  {
    id: 'daily-investigator',
    title: 'Daily Investigator',
    description: 'Complete the Daily Mystery Challenge.',
    icon: 'CalendarCheck',
    badgeColor: 'text-purple-300 border-purple-500/40 bg-purple-500/10',
  },
  {
    id: 'master-of-manor',
    title: 'Master of the Manor',
    description: 'Complete all five mystery rooms in the estate.',
    icon: 'Crown',
    badgeColor: 'text-antique-gold-light border-antique-gold bg-antique-gold/20',
  },
];

export const ACHIEVEMENT_MAP = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));
