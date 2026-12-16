import GameCard from './GameCard.tsx';
import { LEVELS } from '../data/mock.ts';
import type { PlayerGame } from '../types.ts';

const GameShelf = ({ games }: { games: PlayerGame[] }) => (
  <div className="shelf">
    {games.map((game) => (
      <GameCard key={game.name} name={game.name} subtitle={LEVELS[game.level - 1]} />
    ))}
  </div>
);

export default GameShelf;
