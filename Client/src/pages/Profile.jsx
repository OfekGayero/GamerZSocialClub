import { useState } from 'react';
import { useStore } from '../state/store.jsx';
import { AVATARS, GAMES, HOURS, LANGUAGES, LEVELS, PLATFORMS } from '../data/mock.js';
import { averageRating } from '../lib/matchScore.js';
import { Avatar, Badges, Select } from '../components/ui.jsx';

const Checks = ({ label, options, value, onChange }) => (
  <fieldset>
    <legend>{label}</legend>
    {options.map((o) => (
      <label key={o} className="check">
        <input type="checkbox" checked={value.includes(o)} onChange={() => onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o])} />
        {o}
      </label>
    ))}
  </fieldset>
);

const Lines = ({ label, value, onChange }) => (
  <label>
    {label} (one per line)
    <textarea rows={3} value={value.join('\n')} onChange={(e) => onChange(e.target.value.split('\n'))} />
  </label>
);

function Editor({ me, onDone }) {
  const { saveProfile } = useStore();
  const [draft, setDraft] = useState(me);
  const set = (key) => (value) => setDraft((d) => ({ ...d, [key]: value }));

  const toggleGame = (name) =>
    set('games')(draft.games.some((g) => g.name === name) ? draft.games.filter((g) => g.name !== name) : [...draft.games, { name, level: 1 }]);

  const setLevel = (name, level) => set('games')(draft.games.map((g) => (g.name === name ? { ...g, level } : g)));

  const submit = (e) => {
    e.preventDefault();
    const clean = (list) => [...new Set(list.map((l) => l.trim()).filter(Boolean))];
    const recentGame = draft.games.some((g) => g.name === draft.recentGame) ? draft.recentGame : (draft.games[0]?.name ?? '');
    saveProfile({ ...draft, recentGame, achievements: clean(draft.achievements), challenges: clean(draft.challenges) });
    onDone();
  };

  return (
    <form className="card stack" onSubmit={submit}>
      <fieldset>
        <legend>Avatar</legend>
        {AVATARS.map((a) => (
          <button type="button" key={a} className={`pick ${a === draft.avatar ? 'on' : ''}`} aria-pressed={a === draft.avatar} onClick={() => set('avatar')(a)}>{a}</button>
        ))}
      </fieldset>
      <label>Username<input value={draft.username} onChange={(e) => set('username')(e.target.value)} required /></label>
      <label>Description<textarea rows={3} value={draft.description} onChange={(e) => set('description')(e.target.value)} /></label>
      <fieldset>
        <legend>Games played and level</legend>
        {GAMES.map((name) => {
          const mine = draft.games.find((g) => g.name === name);
          return (
            <div key={name} className="row">
              <label className="check grow"><input type="checkbox" checked={!!mine} onChange={() => toggleGame(name)} />{name}</label>
              {mine && (
                <select aria-label={`${name} level`} value={mine.level} onChange={(e) => setLevel(name, Number(e.target.value))}>
                  {LEVELS.map((l, i) => <option key={l} value={i + 1}>{l}</option>)}
                </select>
              )}
            </div>
          );
        })}
      </fieldset>
      {draft.games.length > 0 && <Select label="Most recent game" value={draft.recentGame} onChange={set('recentGame')} options={draft.games.map((g) => g.name)} />}
      <Checks label="Platforms" options={PLATFORMS} value={draft.platforms} onChange={set('platforms')} />
      <Checks label="Active hours" options={HOURS} value={draft.hours} onChange={set('hours')} />
      <Checks label="Languages" options={LANGUAGES} value={draft.languages} onChange={set('languages')} />
      <Lines label="Achievements" value={draft.achievements} onChange={set('achievements')} />
      <Lines label="Challenges" value={draft.challenges} onChange={set('challenges')} />
      <div className="row">
        <button type="submit">Save</button>
        <button type="button" className="ghost" onClick={onDone}>Cancel</button>
      </div>
    </form>
  );
}

const List = ({ title, items }) => (
  <div className="card">
    <h2>{title}</h2>
    {items.length ? <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul> : <p className="muted">Nothing here yet.</p>}
  </div>
);

export default function MyProfile() {
  const { me } = useStore();
  const [editing, setEditing] = useState(false);
  const rating = averageRating(me);

  return (
    <>
      <h1>Gamer Info</h1>
      {editing ? (
        <Editor me={me} onDone={() => setEditing(false)} />
      ) : (
        <>
          <div className="card row">
            <Avatar icon={me.avatar} size="xl" />
            <div className="grow">
              <h2>{me.username}</h2>
              <p>{me.description}</p>
              <small>🎮 Most recent: {me.recentGame || 'None'} · ⭐ {rating ? rating.toFixed(1) : 'No ratings'}</small>
              <Badges items={[...me.platforms, ...me.languages]} />
            </div>
            <button onClick={() => setEditing(true)}>Edit profile</button>
          </div>
          <List title="Games played" items={me.games.map((g) => `${g.name} (${LEVELS[g.level - 1]})`)} />
          <List title="Active hours" items={me.hours} />
          <List title="Achievements" items={me.achievements} />
          <List title="Challenges" items={me.challenges} />
        </>
      )}
    </>
  );
}
