import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useStore } from '../state/store.jsx';
import { GAMES, LANGUAGES, LEVELS, ME, PLATFORMS } from '../data/mock.js';
import { matchScore, averageRating } from '../lib/matchScore.js';
import { Avatar, Badges, Collapse, Empty, PlayerRow, Select } from '../components/ui.jsx';

export function FriendButton({ id }) {
  const { me, friendRequests, sentRequests, sendFriendRequest, answerFriendRequest } = useStore();
  if (id === ME) return null;
  if (me.friends.includes(id)) return <span className="badge">✓ Friends</span>;
  if (friendRequests.includes(id)) return <button onClick={() => answerFriendRequest(id, true)}>Accept request</button>;
  const sent = sentRequests.includes(id);
  return (
    <button disabled={sent} onClick={() => sendFriendRequest(id)}>
      {sent ? 'Request sent' : 'Add friend'}
    </button>
  );
}

export function FindPlayers() {
  const { me, users } = useStore();
  const [game, setGame] = useState('');
  const [platform, setPlatform] = useState('');
  const [language, setLanguage] = useState('');
  const filtering = game || platform || language;

  const results = users
    .filter((u) => u.id !== ME && !me.friends.includes(u.id))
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
        <Select label="Game" value={game} onChange={setGame} options={GAMES} any="Any game" />
        <Select label="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} any="Any platform" />
        <Select label="Language" value={language} onChange={setLanguage} options={LANGUAGES} any="Any language" />
      </div>
      <h2>{filtering ? 'Results' : 'Recommended for you'}</h2>
      {!results.length && <Empty>No players match these filters.</Empty>}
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
            <FriendButton id={u.id} />
          </div>
        ))}
      </div>
    </>
  );
}

function Breakdown({ me, player }) {
  const { total, parts } = matchScore(me, player);
  return (
    <div className="card">
      <h2>Why did you get {total}?</h2>
      {parts.map((p) => (
        <div key={p.key} className="bar">
          <span>{p.label}</span>
          <b>+{p.points} / {p.max}</b>
          <progress value={p.points} max={p.max} />
        </div>
      ))}
    </div>
  );
}

export function Player() {
  const { id } = useParams();
  const { me, userById, chats, myRatings, ratePlayer } = useStore();
  const player = userById(id);
  if (!player || id === ME) return <Navigate to="/profile" replace />;

  const rating = averageRating(player);
  const lastMessage = chats[id]?.at(-1);

  return (
    <>
      <div className="card row">
        <Avatar icon={player.avatar} size="xl" />
        <div className="grow">
          <h1>{player.username}</h1>
          <p>{player.description}</p>
          <small>🕒 {player.lastOnline} · 🎮 {player.recentGame} · ⭐ {rating ? rating.toFixed(1) : 'No ratings'}</small>
          <Badges items={[...player.platforms, ...player.languages]} />
        </div>
        <div className="stack">
          <FriendButton id={id} />
          <Link className="button" to={`/messages/${id}`}>Message</Link>
        </div>
      </div>
      {lastMessage && <p className="card">💬 {lastMessage.from === ME ? 'You' : player.username}: {lastMessage.text}</p>}
      <Breakdown me={me} player={player} />
      <div className="card">
        <h2>Games</h2>
        {player.games.map((g) => (
          <div key={g.name} className="row">
            <span className="grow">{g.name}</span>
            <small>{LEVELS[g.level - 1]}</small>
          </div>
        ))}
        <small>Usually plays: {player.hours.join(', ')}</small>
      </div>
      <Collapse title="Achievements" items={player.achievements} />
      <Collapse title="Challenges" items={player.challenges} />
      <h2>Friends list</h2>
      {!player.friends.length && <Empty>No friends yet.</Empty>}
      {player.friends.map((f) => (
        <PlayerRow key={f} player={userById(f)} to={f === ME ? '/profile' : `/players/${f}`} />
      ))}
      <div className="card row">
        <span className="grow">Played together? Rate {player.username}.</span>
        <span className="stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} className="link" aria-label={`Rate ${n} of 5`} onClick={() => ratePlayer(id, n)}>
              {n <= (myRatings[id] ?? 0) ? '★' : '☆'}
            </button>
          ))}
        </span>
      </div>
    </>
  );
}
