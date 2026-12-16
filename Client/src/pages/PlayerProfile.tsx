import { Link, Navigate, useParams } from 'react-router-dom';
import Avatar from '../components/Avatar.tsx';
import Badges from '../components/Badges.tsx';
import Collapse from '../components/Collapse.tsx';
import Empty from '../components/Empty.tsx';
import FriendButton from '../components/FriendButton.tsx';
import MatchBreakdown from '../components/MatchBreakdown.tsx';
import PlayerRow from '../components/PlayerRow.tsx';
import { useStore } from '../hooks/useStore.ts';
import { LEVELS, ME } from '../data/mock.ts';
import { averageRating } from '../utils/matchScore.ts';

const PlayerProfile = () => {
  const { id } = useParams<{ id: string }>();
  const { me, userById, chats, myRatings, ratePlayer } = useStore();
  const player = userById(id ?? '');

  if (id === ME) return <Navigate to="/profile" replace />;
  if (!player) return <Empty>Player not found. <Link to="/find">Find players</Link></Empty>;

  const rating = averageRating(player);
  const messages = chats[player.id] ?? [];
  const lastMessage = messages[messages.length - 1];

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
          <FriendButton playerId={player.id} />
          <Link className="button" to={`/messages/${player.id}`}>Message</Link>
        </div>
      </div>
      {lastMessage && <p className="card">💬 {lastMessage.from === ME ? 'You' : player.username}: {lastMessage.text}</p>}
      <MatchBreakdown me={me} player={player} />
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
      {/* The key closes the section again when another player is shown */}
      <Collapse key={`achievements-${player.id}`} title="Achievements" items={player.achievements} />
      <Collapse key={`challenges-${player.id}`} title="Challenges" items={player.challenges} />
      <h2>Friends list</h2>
      {player.friends.length === 0 && <Empty>No friends yet.</Empty>}
      {player.friends.map((friendId) => (
        <PlayerRow key={friendId} playerId={friendId} to={friendId === ME ? '/profile' : `/players/${friendId}`} />
      ))}
      <div className="card row">
        <span className="grow">Played together? Rate {player.username}.</span>
        <span className="stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} className="link" aria-label={`Rate ${n} of 5`} onClick={() => ratePlayer(player.id, n)}>
              {n <= (myRatings[player.id] ?? 0) ? '★' : '☆'}
            </button>
          ))}
        </span>
      </div>
    </>
  );
};

export default PlayerProfile;
