import { GAME_INFO } from '../data/gameInfo.ts';
import type { Achievement, System } from '../types.ts';

export const SYSTEM_NAMES: Record<System, string> = { xbox: 'Xbox', psn: 'PlayStation', steam: 'Steam' };
export const TROPHY_POINTS = { bronze: 15, silver: 30, gold: 90, platinum: 300 };

// The achievement system a player's platform uses in one game. Switch and Mobile have none.
const systemOf = (platform: string, game: string): System | undefined => {
  if (platform === 'Xbox') return 'xbox';
  if (platform === 'PlayStation') return 'psn';
  if (platform === 'PC') return GAME_INFO[game]?.pcSystem ?? 'steam';
  return undefined;
};

export const gameSystems = (game: string) => Object.keys(GAME_INFO[game]?.totals ?? {}) as System[];

// The systems of a player that exist for at least one of these games
export const playerSystems = (platforms: string[], games: string[]) => {
  const found = platforms.flatMap((platform) =>
    games.flatMap((game) => {
      const system = systemOf(platform, game);
      return system && gameSystems(game).includes(system) ? [system] : [];
    }),
  );
  return [...new Set(found)];
};

export const onSystem = (game: string, system: System) =>
  (GAME_INFO[game]?.achievements ?? []).filter((a) => a[system] !== undefined);

// The score line, written the way each platform counts it
export const scoreText = (system: System, unlocked: Achievement[]) => {
  if (system === 'xbox') {
    return `Ⓖ ${unlocked.reduce((sum, a) => sum + (a.xbox ?? 0), 0).toLocaleString('en-US')}`;
  }
  if (system === 'psn') {
    const count = (tier: string) => unlocked.filter((a) => a.psn === tier).length;
    const points = unlocked.reduce((sum, a) => sum + (a.psn ? TROPHY_POINTS[a.psn] : 0), 0);
    return `🥇 ${count('gold')} · 🥈 ${count('silver')} · 🥉 ${count('bronze')} · ${points} trophy points`;
  }
  return `${unlocked.length} unlocked`;
};
