import { useStore } from '../hooks/useStore.ts';
import { ME } from '../data/mock.ts';

const FriendButton = ({ playerId }: { playerId: string }) => {
  const { me, friendRequests, sentRequests, sendFriendRequest, answerFriendRequest } = useStore();

  if (playerId === ME) return null;
  if (me.friends.includes(playerId)) return <span className="badge">✓ Friends</span>;
  if (friendRequests.includes(playerId)) {
    return <button onClick={() => answerFriendRequest(playerId, true)}>Accept request</button>;
  }

  const isSent = sentRequests.includes(playerId);
  return (
    <button disabled={isSent} onClick={() => sendFriendRequest(playerId)}>
      {isSent ? 'Request sent' : 'Add friend'}
    </button>
  );
};

export default FriendButton;
