import { Link, Navigate, useParams } from 'react-router-dom';
import { useStore } from '../state/store.jsx';
import { ME } from '../data/mock.js';
import { Avatar, Empty, PlayerRow, SendBox } from '../components/ui.jsx';

export function Friends() {
  const { me, userById, chats } = useStore();
  return (
    <>
      <h1>Friends</h1>
      {!me.friends.length && <Empty>No friends yet. <Link to="/find">Find players</Link></Empty>}
      {me.friends.map((id) => (
        <PlayerRow key={id} player={userById(id)} to={`/players/${id}`} subtitle={chats[id] ? `💬 ${chats[id].at(-1).text}` : 'No messages yet'} />
      ))}
    </>
  );
}

export function Messages() {
  const { id } = useParams();
  const { userById, chats, sendMessage, voteMessage } = useStore();
  const player = userById(id);
  if (!player || id === ME) return <Navigate to="/friends" replace />;
  const messages = chats[id] ?? [];

  return (
    <>
      <Link to={`/players/${id}`} className="row plain">
        <Avatar icon={player.avatar} />
        <h1>{player.username}</h1>
      </Link>
      <div className="card chat">
        {!messages.length && <p className="muted">Say hi to start the conversation.</p>}
        {messages.map((m) => (
          <div key={m.id} className={`bubble ${m.from === ME ? 'mine' : ''}`}>
            <span>{m.text}</span>
            <span className="votes">
              <button className={`link ${m.vote === 1 ? 'on' : ''}`} aria-label="Like" aria-pressed={m.vote === 1} onClick={() => voteMessage(id, m.id, 1)}>👍</button>
              <button className={`link ${m.vote === -1 ? 'on' : ''}`} aria-label="Dislike" aria-pressed={m.vote === -1} onClick={() => voteMessage(id, m.id, -1)}>👎</button>
            </span>
          </div>
        ))}
      </div>
      <SendBox placeholder="Write a message" onSend={(text) => sendMessage(id, text)} />
    </>
  );
}
