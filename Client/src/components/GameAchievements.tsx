import { useState } from 'react';
import AchievementList from './AchievementList.tsx';
import SystemTabs from './SystemTabs.tsx';
import { GAME_INFO } from '../data/gameInfo.ts';
import { gameSystems, onSystem, playerSystems, scoreText, TROPHY_POINTS } from '../utils/achievements.ts';
import type { System, User } from '../types.ts';

interface GameAchievementsProps {
  game: string;
  player: User;
}

const GameAchievements = ({ game, player }: GameAchievementsProps) => {
  const [chosen, setChosen] = useState<System>();
  const systems = gameSystems(game);
  const own = playerSystems(player.platforms, [game])[0];
  const system = chosen ?? own ?? systems[0];

  if (!system) {
    return (
      <div className="card">
        <h2>Achievements</h2>
        <p className="muted">No achievement list is available for this game.</p>
      </div>
    );
  }

  const { totals } = GAME_INFO[game];
  const list = onSystem(game, system);
  const unlocked = list.filter((a) => player.achievements.includes(a.id));
  const count = totals[system]?.count ?? list.length;

  return (
    <div className="card">
      <h2>{system === 'psn' ? 'Trophies' : 'Achievements'}</h2>
      <SystemTabs systems={systems} selected={system} onSelect={setChosen} />
      {!own && <p className="muted">This game has no achievements on your platforms.</p>}
      <p className="score">{scoreText(system, unlocked)}</p>
      {system === 'xbox' && (
        <p>
          {unlocked.length} of {count} achievements · {totals.xbox?.gamerscore.toLocaleString('en-US')} G in the game
        </p>
      )}
      {system === 'psn' && totals.psn && (
        <p>
          {Math.floor((unlocked.length / count) * 100)}% of the trophies · {totals.psn.platinum} platinum (
          {TROPHY_POINTS.platinum} points), {totals.psn.gold} gold, {totals.psn.silver} silver, {totals.psn.bronze} bronze
        </p>
      )}
      {system === 'steam' && (
        <p>
          {unlocked.length} of {count} achievements
        </p>
      )}
      <progress value={unlocked.length} max={count} />
      {list.length < count && (
        <p className="muted">
          Showing {list.length} of {count}.
        </p>
      )}
      <AchievementList achievements={list} unlocked={player.achievements} system={system} />
    </div>
  );
};

export default GameAchievements;
