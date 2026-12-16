import { Link } from 'react-router-dom';
import Empty from '../components/Empty.tsx';
import PlayerRow from '../components/PlayerRow.tsx';
import { useStore } from '../hooks/useStore.ts';

const Friends = () => {
  const { me, chats } = useStore();

  const preview = (friendId: string) => {
    const messages = chats[friendId] ?? [];
    return messages.length > 0 ? `💬 ${messages[messages.length - 1].text}` : 'No messages yet';
  };

  return (
    <>
      <h1>Friends</h1>
      {me.friends.length === 0 && <Empty>No friends yet. <Link to="/find">Find players</Link></Empty>}
      {me.friends.map((id) => (
        <PlayerRow key={id} playerId={id} to={`/players/${id}`} subtitle={preview(id)} />
      ))}
    </>
  );
};

export default Friends;
