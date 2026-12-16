import { Link } from 'react-router-dom';
import NotFound from './NotFound.tsx';
import Avatar from '../components/Avatar.tsx';
import Badges from '../components/Badges.tsx';
import Empty from '../components/Empty.tsx';
import SendBox from '../components/SendBox.tsx';
import { useGroup } from '../hooks/useGroup.ts';
import { useStore } from '../hooks/useStore.ts';
import { GAME_INFO } from '../data/gameInfo.ts';
import { ME } from '../data/mock.ts';

// One screen covers both "Group" and "Managed Group": the leader also sees join requests.
const GroupPage = () => {
  const group = useGroup();
  const { userById, postToBoard, requestToJoin } = useStore();
  if (!group) return <NotFound />;
  const isMember = group.members.includes(ME);

  return (
    <>
      <div className="card hero">
        {GAME_INFO[group.game] && <img className="banner" src={GAME_INFO[group.game].hero} alt="" />}
        <Avatar icon={group.icon} size="xl" />
        <h1>{group.name}</h1>
        <Badges items={[group.game, group.platform]} />
        <p>{group.description}</p>
        <div className="row">
          <Link className="button" to={`/groups/${group.id}/members`}>Members ({group.members.length})</Link>
          {group.leader === ME && (
            <Link className="button" to={`/groups/${group.id}/requests`}>Join requests ({group.requests.length})</Link>
          )}
          {!isMember && (
            <button disabled={group.requests.includes(ME)} onClick={() => requestToJoin(group.id)}>
              {group.requests.includes(ME) ? 'Requested' : 'Request to join'}
            </button>
          )}
        </div>
      </div>
      <h2>Message board</h2>
      {!isMember ? (
        <Empty>Join the group to read and write messages.</Empty>
      ) : (
        <>
          <div className="card stack">
            {group.board.length === 0 && <p className="muted">No messages yet.</p>}
            {group.board.map((m) => (
              <p key={m.id}><strong>{userById(m.from)?.username}:</strong> {m.text}</p>
            ))}
          </div>
          <SendBox key={group.id} placeholder="Write to the group" onSend={(text) => postToBoard(group.id, text)} />
        </>
      )}
    </>
  );
};

export default GroupPage;
