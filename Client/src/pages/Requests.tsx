import Empty from '../components/Empty.tsx';
import JoinRequestCard from '../components/JoinRequestCard.tsx';
import PlayerRow from '../components/PlayerRow.tsx';
import { useStore } from '../hooks/useStore.ts';
import { ME } from '../data/mock.ts';

const Requests = () => {
  const { friendRequests, answerFriendRequest, groups } = useStore();
  const joins = groups
    .filter((g) => g.leader === ME)
    .flatMap((g) => g.requests.map((userId) => ({ group: g, userId })));

  return (
    <>
      <h1>Requests</h1>
      <h2>Friend requests</h2>
      {friendRequests.length === 0 && <Empty>No pending friend requests.</Empty>}
      {friendRequests.map((id) => (
        <PlayerRow key={id} playerId={id} to={`/players/${id}`}>
          <button onClick={() => answerFriendRequest(id, true)}>Accept</button>
          <button className="ghost" onClick={() => answerFriendRequest(id, false)}>Decline</button>
        </PlayerRow>
      ))}
      <h2>Group join requests</h2>
      {joins.length === 0 && <Empty>No pending join requests.</Empty>}
      {joins.map(({ group, userId }) => (
        <JoinRequestCard key={`${group.id}-${userId}`} group={group} userId={userId} />
      ))}
    </>
  );
};

export default Requests;
