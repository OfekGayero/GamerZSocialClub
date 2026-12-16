import { useState } from 'react';
import { Link } from 'react-router-dom';
import NotFound from './NotFound.tsx';
import FriendButton from '../components/FriendButton.tsx';
import PlayerRow from '../components/PlayerRow.tsx';
import { useGroup } from '../hooks/useGroup.ts';
import { useStore } from '../hooks/useStore.ts';
import { ME } from '../data/mock.ts';

const GroupMembers = () => {
  const group = useGroup();
  const { removeMember } = useStore();
  const [confirming, setConfirming] = useState<string | null>(null);
  if (!group) return <NotFound />;
  const ordered = [group.leader, ...group.members.filter((m) => m !== group.leader)];

  return (
    <>
      <Link to={`/groups/${group.id}`}>← {group.name}</Link>
      <h1>Members</h1>
      {ordered.map((id) => (
        <PlayerRow
          key={id}
          playerId={id}
          to={id === ME ? '/profile' : `/players/${id}`}
          subtitle={id === group.leader ? '👑 Group manager' : undefined}
        >
          {id !== ME && (
            <>
              <FriendButton playerId={id} />
              <Link className="button" to={`/messages/${id}`}>Message</Link>
              {group.leader === ME &&
                (confirming === id ? (
                  <>
                    <button className="danger" onClick={() => removeMember(group.id, id)}>Confirm removal</button>
                    <button className="ghost" onClick={() => setConfirming(null)}>Keep</button>
                  </>
                ) : (
                  <button className="ghost" onClick={() => setConfirming(id)}>Remove member</button>
                ))}
            </>
          )}
        </PlayerRow>
      ))}
    </>
  );
};

export default GroupMembers;
