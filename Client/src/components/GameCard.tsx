import { Link } from 'react-router-dom';
import { GAME_INFO } from '../data/gameInfo.ts';

interface GameCardProps {
  name: string;
  subtitle?: string;
}

// A store-like cover tile. A game the admin added has no art and no page.
const GameCard = ({ name, subtitle }: GameCardProps) => {
  const info = GAME_INFO[name];
  const content = (
    <>
      {info ? <img src={info.cover} alt="" /> : <span className="no-cover">🎮</span>}
      <strong>{name}</strong>
      {subtitle && <small>{subtitle}</small>}
    </>
  );

  return info ? (
    <Link to={`/games/${info.id}`} className="game-card plain">{content}</Link>
  ) : (
    <div className="game-card">{content}</div>
  );
};

export default GameCard;
