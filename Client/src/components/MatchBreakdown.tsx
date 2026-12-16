import { matchScore } from '../utils/matchScore.ts';
import type { User } from '../types.ts';

interface MatchBreakdownProps {
  me: User;
  player: User;
}

const MatchBreakdown = ({ me, player }: MatchBreakdownProps) => {
  const { total, parts } = matchScore(me, player);

  return (
    <div className="card">
      <h2>Why did you get {total}?</h2>
      {parts.map((part) => (
        <div key={part.key} className="bar">
          <span>{part.label}</span>
          <b>+{part.points} / {part.max}</b>
          <progress value={part.points} max={part.max} />
        </div>
      ))}
    </div>
  );
};

export default MatchBreakdown;
