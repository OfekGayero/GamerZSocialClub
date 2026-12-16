import GameRow from '../components/GameRow.tsx';
import SendBox from '../components/SendBox.tsx';
import { useStore } from '../hooks/useStore.ts';

const ManageGames = () => {
  const { games, addGame } = useStore();

  return (
    <>
      <h1>Manage Games</h1>
      <SendBox placeholder="New game name" label="Add game" onSend={addGame} />
      {games.map((name) => <GameRow key={name} name={name} />)}
    </>
  );
};

export default ManageGames;
