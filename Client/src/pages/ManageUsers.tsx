import { useState } from 'react';
import Avatar from '../components/Avatar.tsx';
import Empty from '../components/Empty.tsx';
import { useStore } from '../hooks/useStore.ts';

const ManageUsers = () => {
  const { users, blocked, toggleBlock } = useStore();
  const [text, setText] = useState<string>('');
  const results = users.filter((u) => u.username.toLowerCase().includes(text.trim().toLowerCase()));

  return (
    <>
      <h1>Manage Users</h1>
      <label>Search by username<input value={text} onChange={(e) => setText(e.target.value)} /></label>
      {results.length === 0 && <Empty>No users found.</Empty>}
      {results.map((u) => {
        const isBlocked = blocked.includes(u.id);
        return (
          <div key={u.id} className="card row">
            <Avatar icon={u.avatar} />
            <span className="grow">
              <strong>{u.username}</strong>
              <small>{isBlocked ? 'Blocked' : u.lastOnline}</small>
            </span>
            <button className={isBlocked ? 'ghost' : 'danger'} onClick={() => toggleBlock(u.id)}>
              {isBlocked ? 'Unblock' : 'Block'}
            </button>
          </div>
        );
      })}
    </>
  );
};

export default ManageUsers;
