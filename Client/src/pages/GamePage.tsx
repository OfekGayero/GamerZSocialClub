import { useParams } from 'react-router-dom';
import NotFound from './NotFound.tsx';
import GameAchievements from '../components/GameAchievements.tsx';
import Empty from '../components/Empty.tsx';
import PlayerRow from '../components/PlayerRow.tsx';
import { useStore } from '../hooks/useStore.ts';
import { GAME_INFO } from '../data/gameInfo.ts';

const GamePage = () => {
  const { id } = useParams<{ id: string }>();
  const { me, users } = useStore();
  const name = Object.keys(GAME_INFO).find((key) => GAME_INFO[key].id === id);
  if (!name) return <NotFound />;

  const info = GAME_INFO[name];
  const friends = users.filter((u) => me.friends.includes(u.id) && u.games.some((g) => g.name === name));

  return (
    <>
      <div className="card game-hero">
        <img src={info.hero} alt={`${name} artwork`} />
        <h1>{name}</h1>
        <small>{info.publisher} · Art: {info.source}</small>
      </div>
      <GameAchievements key={name} game={name} player={me} />
      <h2>Friends who play</h2>
      {friends.length === 0 && <Empty>None of your friends play this game yet.</Empty>}
      {friends.map((friend) => <PlayerRow key={friend.id} playerId={friend.id} to={`/players/${friend.id}`} />)}
    </>
  );
};

export default GamePage;
