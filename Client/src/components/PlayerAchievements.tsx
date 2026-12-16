import { useState } from 'react';
import AchievementList from './AchievementList.tsx';
import SystemTabs from './SystemTabs.tsx';
import { GAME_INFO } from '../data/gameInfo.ts';
import { onSystem, playerSystems, scoreText } from '../utils/achievements.ts';
import type { System, User } from '../types.ts';

// The achievements a player unlocked, shown the way the player's platform shows them
const PlayerAchievements = ({ player }: { player: User }) => {
  const [chosen, setChosen] = useState<System>();
  const names = player.games.map((g) => g.name);
  const systems = playerSystems(player.platforms, names);
  const system = chosen && systems.includes(chosen) ? chosen : systems[0];

  if (!system) {
    return (
      <div className="card">
        <h2>Achievements</h2>
        <p className="muted">No achievements on this player's platforms.</p>
      </div>
    );
  }

  const rows = names
    .map((name) => ({
      name,
      total: GAME_INFO[name]?.totals[system],
      unlocked: onSystem(name, system).filter((a) => player.achievements.includes(a.id)),
    }))
    .filter((row) => row.unlocked.length > 0);

  return (
    <div className="card">
      <h2>Achievements</h2>
      <SystemTabs systems={systems} selected={system} onSelect={setChosen} />
      <p className="score">{scoreText(system, rows.flatMap((row) => row.unlocked))}</p>
      {rows.length === 0 && <p className="muted">Nothing here yet.</p>}
      {rows.map((row) => (
        <section key={row.name}>
          <h3>
            {row.name} · {row.unlocked.length} of {row.total?.count}
          </h3>
          <AchievementList achievements={row.unlocked} unlocked={player.achievements} system={system} />
        </section>
      ))}
    </div>
  );
};

export default PlayerAchievements;
