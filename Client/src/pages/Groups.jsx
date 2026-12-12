import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useStore } from '../state/store.jsx';
import { GAMES, GROUP_ICONS, LEVELS, ME, PLATFORMS } from '../data/mock.js';
import { Avatar, Badges, Empty, PlayerRow, Select, SendBox } from '../components/ui.jsx';
import { FriendButton } from './Players.jsx';

function GroupRow({ group }) {
  const { userById } = useStore();
  const last = group.board.at(-1);
  return (
    <Link to={`/groups/${group.id}`} className="card row plain">
      <Avatar icon={group.icon} />
      <span className="grow">
        <strong>{group.name}</strong>
        <small className="clip">{last ? `${userById(last.from).username}: ${last.text}` : 'No messages yet'}</small>
      </span>
      {group.leader === ME && group.requests.length > 0 && <span className="count">{group.requests.length}</span>}
    </Link>
  );
}

function CreateGroup({ onDone }) {
  const { createGroup } = useStore();
  const [draft, setDraft] = useState({ name: '', description: '', icon: GROUP_ICONS[0], game: GAMES[0], platform: PLATFORMS[0] });
  const set = (key) => (value) => setDraft((d) => ({ ...d, [key]: value }));

  const submit = (e) => {
    e.preventDefault();
    createGroup({ ...draft, name: draft.name.trim() });
    onDone();
  };

  return (
    <form className="card stack" onSubmit={submit}>
      <label>Title<input value={draft.name} onChange={(e) => set('name')(e.target.value)} required pattern=".*\S.*" /></label>
      <label>Description<textarea rows={2} value={draft.description} onChange={(e) => set('description')(e.target.value)} required /></label>
      <div>
        {GROUP_ICONS.map((i) => (
          <button type="button" key={i} className={`pick ${i === draft.icon ? 'on' : ''}`} aria-pressed={i === draft.icon} onClick={() => set('icon')(i)}>{i}</button>
        ))}
      </div>
      <div className="filters">
        <Select label="Game" value={draft.game} onChange={set('game')} options={GAMES} />
        <Select label="Platform" value={draft.platform} onChange={set('platform')} options={PLATFORMS} />
      </div>
      <button type="submit">Create</button>
    </form>
  );
}

export function MyGroups() {
  const { groups } = useStore();
  const [creating, setCreating] = useState(false);
  const managed = groups.filter((g) => g.leader === ME);
  const joined = groups.filter((g) => g.leader !== ME && g.members.includes(ME));

  return (
    <>
      <h1>Groups</h1>
      <div className="row">
        <Link className="button" to="/browse">Browse groups</Link>
        <button className="ghost" onClick={() => setCreating(!creating)}>{creating ? 'Cancel' : 'Create group'}</button>
      </div>
      {creating && <CreateGroup onDone={() => setCreating(false)} />}
      {managed.length > 0 && <h2>Managed groups</h2>}
      {managed.map((g) => <GroupRow key={g.id} group={g} />)}
      <h2>Member of</h2>
      {!joined.length && <Empty>You have not joined other groups yet.</Empty>}
      {joined.map((g) => <GroupRow key={g.id} group={g} />)}
    </>
  );
}

export function BrowseGroups() {
  const { groups, userById, requestToJoin } = useStore();
  const [game, setGame] = useState('');
  const [platform, setPlatform] = useState('');
  const [text, setText] = useState('');
  const query = text.trim().toLowerCase();

  const results = groups
    .filter((g) => !game || g.game === game)
    .filter((g) => !platform || g.platform === platform)
    .filter((g) => !query || `${g.name} ${g.description}`.toLowerCase().includes(query));

  return (
    <>
      <h1>Browse Groups</h1>
      <div className="filters">
        <label>Search<input value={text} onChange={(e) => setText(e.target.value)} placeholder="Title or description" /></label>
        <Select label="Topic (game)" value={game} onChange={setGame} options={GAMES} any="Any game" />
        <Select label="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} any="Any platform" />
      </div>
      {!results.length && <Empty>No groups match your search.</Empty>}
      <div className="grid">
        {results.map((g) => (
          <div key={g.id} className="card stack">
            <Link to={`/groups/${g.id}`} className="row plain">
              <Avatar icon={g.icon} />
              <strong>{g.name}</strong>
            </Link>
            <Badges items={[g.game, g.platform]} />
            <p>{g.description}</p>
            <small>👑 {userById(g.leader).username}</small>
            {g.members.includes(ME) ? (
              <span className="badge">✓ Member</span>
            ) : (
              <button disabled={g.requests.includes(ME)} onClick={() => requestToJoin(g.id)}>
                {g.requests.includes(ME) ? 'Requested' : 'Request to join'}
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

function useGroup() {
  const { id } = useParams();
  return useStore().groups.find((g) => g.id === id);
}

// One screen covers both "Group" and "Managed Group": the leader also sees join requests.
export function Group() {
  const group = useGroup();
  const { userById, postToBoard, requestToJoin } = useStore();
  if (!group) return <Navigate to="/groups" replace />;
  const isMember = group.members.includes(ME);

  return (
    <>
      <div className="card hero">
        <Avatar icon={group.icon} size="xl" />
        <h1>{group.name}</h1>
        <Badges items={[group.game, group.platform]} />
        <p>{group.description}</p>
        <div className="row">
          <Link className="button" to={`/groups/${group.id}/members`}>Members ({group.members.length})</Link>
          {group.leader === ME && <Link className="button" to={`/groups/${group.id}/requests`}>Join requests ({group.requests.length})</Link>}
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
            {!group.board.length && <p className="muted">No messages yet.</p>}
            {group.board.map((m) => (
              <p key={m.id}><strong>{userById(m.from).username}:</strong> {m.text}</p>
            ))}
          </div>
          <SendBox placeholder="Write to the group" onSend={(text) => postToBoard(group.id, text)} />
        </>
      )}
    </>
  );
}

export function Members() {
  const group = useGroup();
  const { userById, removeMember } = useStore();
  const [confirming, setConfirming] = useState(null);
  if (!group) return <Navigate to="/groups" replace />;
  const ordered = [group.leader, ...group.members.filter((m) => m !== group.leader)];

  return (
    <>
      <Link to={`/groups/${group.id}`}>← {group.name}</Link>
      <h1>Members</h1>
      {ordered.map((id) => (
        <PlayerRow key={id} player={userById(id)} to={id === ME ? '/profile' : `/players/${id}`} subtitle={id === group.leader ? '👑 Group manager' : null}>
          {id !== ME && (
            <>
              <FriendButton id={id} />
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
}

export function JoinRequestCard({ group, userId }) {
  const { userById, answerJoinRequest } = useStore();
  const player = userById(userId);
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
}

export function JoinRequests() {
  const group = useGroup();
  if (!group || group.leader !== ME) return <Navigate to="/groups" replace />;
  return (
    <>
      <Link to={`/groups/${group.id}`}>← {group.name}</Link>
      <h1>Join requests</h1>
      {!group.requests.length && <Empty>No pending requests.</Empty>}
      {group.requests.map((id) => <JoinRequestCard key={id} group={group} userId={id} />)}
    </>
  );
}
