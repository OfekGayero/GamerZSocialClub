import { useState } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar.tsx';
import Badges from '../components/Badges.tsx';
import Empty from '../components/Empty.tsx';
import FriendButton from '../components/FriendButton.tsx';
import Select from '../components/Select.tsx';
import { useStore } from '../hooks/useStore.ts';
import { LANGUAGES, ME, PLATFORMS } from '../data/mock.ts';
import { matchScore } from '../utils/matchScore.ts';

const FindPlayers = () => {
  const { me, users, blocked, games } = useStore();
  const [game, setGame] = useState<string>('');
  const [platform, setPlatform] = useState<string>('');
  const [language, setLanguage] = useState<string>('');
  const isFiltering = game !== '' || platform !== '' || language !== '';

  // Derived state: calculated on every render, the source array is not changed
  const results = users
    .filter((u) => u.id !== ME && !me.friends.includes(u.id) && !blocked.includes(u.id))
    .filter((u) => !game || u.games.some((g) => g.name === game))
    .filter((u) => !platform || u.platforms.includes(platform))
    .filter((u) => !language || u.languages.includes(language))
    .map((u) => ({ ...u, score: matchScore(me, u).total }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  return (
    <>
      <h1>Find Players</h1>
      <div className="filters">
        <Select label="Game" value={game} options={games} any="Any game" onChange={(e) => setGame(e.target.value)} />
        <Select label="Platform" value={platform} options={PLATFORMS} any="Any platform" onChange={(e) => setPlatform(e.target.value)} />
        <Select label="Language" value={language} options={LANGUAGES} any="Any language" onChange={(e) => setLanguage(e.target.value)} />
      </div>
      <h2>{isFiltering ? 'Results' : 'Recommended for you'}</h2>
      {results.length === 0 && <Empty>No players match these filters.</Empty>}
      <div className="grid">
        {results.map((u) => (
          <div key={u.id} className="card stack">
            <Link to={`/players/${u.id}`} className="row plain">
              <Avatar icon={u.avatar} />
              <span className="grow">
                <strong>{u.username}</strong>
                <small>{u.hours.join(', ')}</small>
              </span>
              <span className="score" title="Match score">{u.score}%</span>
            </Link>
            <Badges items={u.platforms} />
            <small>{u.games.map((g) => g.name).join(' · ')}</small>
            <FriendButton playerId={u.id} />
          </div>
        ))}
      </div>
    </>
  );
};

export default FindPlayers;
