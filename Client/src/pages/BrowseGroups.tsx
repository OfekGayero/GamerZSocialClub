import { useState } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar.tsx';
import Badges from '../components/Badges.tsx';
import Empty from '../components/Empty.tsx';
import Select from '../components/Select.tsx';
import { useStore } from '../hooks/useStore.ts';
import { GAME_INFO } from '../data/gameInfo.ts';
import { ME, PLATFORMS } from '../data/mock.ts';

const BrowseGroups = () => {
  const { groups, userById, requestToJoin, games } = useStore();
  const [game, setGame] = useState<string>('');
  const [platform, setPlatform] = useState<string>('');
  const [text, setText] = useState<string>('');
  const query = text.trim().toLowerCase();

  const results = groups
    .filter((g) => !game || g.game === game)
    .filter((g) => !platform || g.platform === platform)
    .filter((g) => `${g.name} ${g.description}`.toLowerCase().includes(query));

  return (
    <>
      <h1>Browse Groups</h1>
      <div className="filters">
        <label>Search<input value={text} onChange={(e) => setText(e.target.value)} placeholder="Title or description" /></label>
        <Select label="Topic (game)" value={game} options={games} any="Any game" onChange={(e) => setGame(e.target.value)} />
        <Select label="Platform" value={platform} options={PLATFORMS} any="Any platform" onChange={(e) => setPlatform(e.target.value)} />
      </div>
      {results.length === 0 && <Empty>No groups match your search.</Empty>}
      <div className="grid">
        {results.map((g) => (
          <div key={g.id} className="card stack">
            {GAME_INFO[g.game] && <img className="banner" src={GAME_INFO[g.game].hero} alt="" />}
            <Link to={`/groups/${g.id}`} className="row plain">
              <Avatar icon={g.icon} />
              <strong>{g.name}</strong>
            </Link>
            <Badges items={[g.game, g.platform]} />
            <p>{g.description}</p>
            <small>👑 {userById(g.leader)?.username}</small>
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
};

export default BrowseGroups;
