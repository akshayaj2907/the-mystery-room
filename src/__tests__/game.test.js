import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS } from '../data/achievements';
import { getDailyChallengeRoom, ROOM_MAP, ROOMS } from '../data/rooms';
import { calculateLevelScore, calculateLiveScore, DIFFICULTY_MODES, formatDuration } from '../utils/scoring';

describe('Room & Hidden Object Integrity', () => {
  it('defines all 5 unique mystery rooms in sequential order', () => {
    expect(ROOMS).toHaveLength(5);
    expect(ROOMS.map((r) => r.orderNumber)).toEqual([1, 2, 3, 4, 5]);
    const ids = new Set(ROOMS.map((r) => r.id));
    expect(ids.size).toBe(5);
  });

  it('gives every room 10–12 objects with valid 1200x720 SVG coordinates', () => {
    for (const room of ROOMS) {
      expect(room.objects.length).toBeGreaterThanOrEqual(10);
      expect(room.objects.length).toBeLessThanOrEqual(12);

      const objIds = new Set();
      for (const obj of room.objects) {
        expect(objIds.has(obj.id)).toBe(false);
        objIds.add(obj.id);
        expect(obj.name.length).toBeGreaterThan(2);
        expect(obj.hintClue.length).toBeGreaterThan(5);
        expect(obj.x).toBeGreaterThanOrEqual(30);
        expect(obj.x).toBeLessThanOrEqual(1170);
        expect(obj.y).toBeGreaterThanOrEqual(30);
        expect(obj.y).toBeLessThanOrEqual(690);
        expect(obj.radius).toBeGreaterThanOrEqual(35);
      }
    }
  });

  it('wires every object ID from rooms.js into its corresponding SVG scene component', () => {
    const sceneFiles = {
      'forgotten-attic': 'Room1Attic.jsx',
      'haunted-library': 'Room2Library.jsx',
      'abandoned-laboratory': 'Room3Lab.jsx',
      'detective-office': 'Room4Office.jsx',
      'secret-mansion': 'Room5Mansion.jsx',
    };

    for (const room of ROOMS) {
      const filePath = path.resolve(process.cwd(), 'src/games/scenes', sceneFiles[room.id]);
      const source = fs.readFileSync(filePath, 'utf8');
      for (const obj of room.objects) {
        expect(source).toContain(`'${obj.id}'`);
      }
    }
  }, 30000);

  it('picks a valid deterministic daily challenge room for any date', () => {
    const d1 = getDailyChallengeRoom(new Date('2026-12-17T12:00:00Z'));
    const d2 = getDailyChallengeRoom(new Date('2026-12-17T12:00:00Z'));
    expect(d1.room.id).toBe(d2.room.id);
    expect(ROOM_MAP[d1.room.id]).toBeDefined();
  });

  it('defines 7 unique detective achievements', () => {
    expect(ACHIEVEMENTS).toHaveLength(7);
    expect(new Set(ACHIEVEMENTS.map((a) => a.id)).size).toBe(7);
  });
});

describe('Scoring & Utility Functions', () => {
  it('awards 3 stars for fast hint-free completion and penalizes hints/misclicks', () => {
    const perfect = calculateLevelScore({
      totalObjects: 10,
      targetTimeSeconds: 180,
      completionTime: 90,
      hintsUsed: 0,
      misclicks: 0,
      difficultyMode: 'detective',
      isDaily: false,
    });
    expect(perfect.stars).toBe(3);
    expect(perfect.score).toBe(Math.round((1500 + 540) * 1.25));

    const hinted = calculateLevelScore({
      totalObjects: 10,
      targetTimeSeconds: 180,
      completionTime: 220,
      hintsUsed: 1,
      misclicks: 4,
      difficultyMode: 'detective',
      isDaily: false,
    });
    expect(hinted.stars).toBe(2);
    expect(hinted.score).toBeLessThan(perfect.score);

    const slowManyHints = calculateLevelScore({
      totalObjects: 10,
      targetTimeSeconds: 180,
      completionTime: 400,
      hintsUsed: 3,
      misclicks: 10,
      difficultyMode: 'casual',
      isDaily: true,
    });
    expect(slowManyHints.stars).toBe(1);
    expect(slowManyHints.breakdown.dailyBonus).toBe(350);
  });

  it('computes live score cleanly without dropping below 0', () => {
    expect(calculateLiveScore({ foundCount: 0, hintsUsed: 3, misclicks: 5, difficultyMode: 'casual' })).toBe(0);
    expect(calculateLiveScore({ foundCount: 5, hintsUsed: 0, misclicks: 0, difficultyMode: 'master' })).toBe(
      Math.round(750 * DIFFICULTY_MODES.master.multiplier)
    );
  });

  it('formats durations as MM:SS', () => {
    expect(formatDuration(0)).toBe('00:00');
    expect(formatDuration(65)).toBe('01:05');
    expect(formatDuration(185)).toBe('03:05');
  });
});
