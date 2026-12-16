import React, { useState } from 'react';
import { useStore } from '../hooks/useStore.ts';

const GameRow = ({ name }: { name: string }) => {
  const { users, groups, games, renameGame, removeGame } = useStore();
  const [draft, setDraft] = useState<string | null>(null); // null = not editing

  const inUse =
    users.filter((u) => u.games.some((g) => g.name === name)).length + groups.filter((g) => g.game === name).length;

  if (draft !== null) {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const next = draft.trim();
      if (next && next !== name && !games.includes(next)) renameGame(name, next);
      setDraft(null);
    };

    return (
      <form className="card row" onSubmit={handleSubmit}>
        <input className="grow" aria-label={`New name for ${name}`} value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button type="submit">Save</button>
        <button type="button" className="ghost" onClick={() => setDraft(null)}>Cancel</button>
      </form>
    );
  }

  return (
    <div className="card row">
      <span className="grow">
        <strong>{name}</strong>
        {inUse > 0 && <small>In use by players or groups, so it cannot be removed</small>}
      </span>
      <button className="ghost" onClick={() => setDraft(name)}>Edit</button>
      <button className="ghost" disabled={inUse > 0} onClick={() => removeGame(name)}>Remove</button>
    </div>
  );
};

export default GameRow;
