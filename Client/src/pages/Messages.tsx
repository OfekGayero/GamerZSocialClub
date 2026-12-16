import { Link, Navigate, useParams } from 'react-router-dom';
import Avatar from '../components/Avatar.tsx';
import SendBox from '../components/SendBox.tsx';
import { useStore } from '../hooks/useStore.ts';
import { ME } from '../data/mock.ts';

const Messages = () => {
  const { id } = useParams<{ id: string }>();
  const { userById, chats, sendMessage, voteMessage } = useStore();
  const player = userById(id ?? '');

  if (!player || player.id === ME) return <Navigate to="/friends" replace />;
  const messages = chats[player.id] ?? [];

  return (
    <>
      <Link to={`/players/${player.id}`} className="row plain">
        <Avatar icon={player.avatar} />
        <h1>{player.username}</h1>
      </Link>
      <div className="card chat">
        {messages.length === 0 && <p className="muted">Say hi to start the conversation.</p>}
        {messages.map((m) => (
          <div key={m.id} className={`bubble ${m.from === ME ? 'mine' : ''}`}>
            <span>{m.text}</span>
            <span className="votes">
              <button className={`link ${m.vote === 1 ? 'on' : ''}`} aria-label="Like" aria-pressed={m.vote === 1} onClick={() => voteMessage(player.id, m.id, 1)}>👍</button>
              <button className={`link ${m.vote === -1 ? 'on' : ''}`} aria-label="Dislike" aria-pressed={m.vote === -1} onClick={() => voteMessage(player.id, m.id, -1)}>👎</button>
            </span>
          </div>
        ))}
      </div>
      <SendBox placeholder="Write a message" onSend={(text) => sendMessage(player.id, text)} />
    </>
  );
};

export default Messages;
