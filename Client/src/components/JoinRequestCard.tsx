import { Link } from 'react-router-dom';
import Avatar from './Avatar.tsx';
import Badges from './Badges.tsx';
import { useStore } from '../hooks/useStore.ts';
import { LEVELS } from '../data/mock.ts';
import type { Group } from '../types.ts';

interface JoinRequestCardProps {
  group: Group;
  userId: string;
}

const JoinRequestCard = ({ group, userId }: JoinRequestCardProps) => {
  const { userById, answerJoinRequest } = useStore();
  const player = userById(userId);
  if (!player) return null;

  return (
    <div className="card stack">
      <Link to={`/players/${userId}`} className="row plain">
        <Avatar icon={player.avatar} />
        <span className="grow">
          <strong>{player.username}</strong>
          <small>wants to join {group.name}</small>
        </span>
        <Badges items={player.platforms} />
      </Link>
      <p>{player.description}</p>
      <small>Games: {player.games.map((g) => `${g.name} (${LEVELS[g.level - 1]})`).join(', ')}</small>
      <small>Most recent: {player.recentGame}</small>
      <div className="row">
        <button onClick={() => answerJoinRequest(group.id, userId, true)}>Accept</button>
        <button className="ghost" onClick={() => answerJoinRequest(group.id, userId, false)}>Decline</button>
      </div>
    </div>
  );
};

export default JoinRequestCard;
