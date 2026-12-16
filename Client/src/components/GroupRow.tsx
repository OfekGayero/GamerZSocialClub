import { Link } from 'react-router-dom';
import Avatar from './Avatar.tsx';
import { useStore } from '../hooks/useStore.ts';
import { ME } from '../data/mock.ts';
import type { Group } from '../types.ts';

const GroupRow = ({ group }: { group: Group }) => {
  const { userById } = useStore();
  const last = group.board[group.board.length - 1];

  return (
    <Link to={`/groups/${group.id}`} className="card row plain">
      <Avatar icon={group.icon} />
      <span className="grow">
        <strong>{group.name}</strong>
        <small className="clip">
          {last ? `${userById(last.from)?.username}: ${last.text}` : 'No messages yet'}
        </small>
      </span>
      {group.leader === ME && group.requests.length > 0 && <span className="count">{group.requests.length}</span>}
    </Link>
  );
};

export default GroupRow;
