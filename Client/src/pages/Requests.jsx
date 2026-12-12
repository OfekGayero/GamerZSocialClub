import { useStore } from '../state/store.jsx';
import { ME } from '../data/mock.js';
import { Empty, PlayerRow } from '../components/ui.jsx';
import { JoinRequestCard } from './Groups.jsx';

export default function Requests() {
  const { friendRequests, answerFriendRequest, groups, userById } = useStore();
  const joins = groups.filter((g) => g.leader === ME).flatMap((g) => g.requests.map((userId) => ({ group: g, userId })));

  return (
    <>
      <h1>Requests</h1>
      <h2>Friend requests</h2>
      {!friendRequests.length && <Empty>No pending friend requests.</Empty>}
      {friendRequests.map((id) => (
        <PlayerRow key={id} player={userById(id)} to={`/players/${id}`}>
          <button onClick={() => answerFriendRequest(id, true)}>Accept</button>
          <button className="ghost" onClick={() => answerFriendRequest(id, false)}>Decline</button>
        </PlayerRow>
      ))}
      <h2>Group join requests</h2>
      {!joins.length && <Empty>No pending join requests.</Empty>}
      {joins.map(({ group, userId }) => <JoinRequestCard key={`${group.id}-${userId}`} group={group} userId={userId} />)}
    </>
  );
}
