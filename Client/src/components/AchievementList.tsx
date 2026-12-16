import type { Achievement, System } from '../types.ts';

interface AchievementListProps {
  achievements: Achievement[];
  unlocked: string[]; // achievement ids
  system: System;
}

const TIER_NAMES = { bronze: 'Bronze', silver: 'Silver', gold: 'Gold' };

const AchievementList = ({ achievements, unlocked, system }: AchievementListProps) => (
  <ul className="achievements">
    {achievements.map((achievement) => {
      const isUnlocked = unlocked.includes(achievement.id);
      return (
        <li key={achievement.id} className={isUnlocked ? '' : 'locked'}>
          {system === 'psn' && <span className={`trophy ${achievement.psn}`}>🏆</span>}
          {system !== 'psn' &&
            (achievement.icon ? <img src={achievement.icon} alt="" loading="lazy" /> : <span className="trophy">🏆</span>)}
          <span className="grow">
            <strong>{achievement.name}</strong>
            <small>{achievement.description}</small>
            {system === 'steam' && <small>{achievement.steam}% of players have this</small>}
          </span>
          <span className="reward">
            {system === 'xbox' && <strong className="gamerscore">Ⓖ {achievement.xbox}</strong>}
            {system === 'psn' && achievement.psn && <strong>{TIER_NAMES[achievement.psn]}</strong>}
            <small>{isUnlocked ? '✓ Unlocked' : '🔒 Locked'}</small>
          </span>
        </li>
      );
    })}
  </ul>
);

export default AchievementList;
