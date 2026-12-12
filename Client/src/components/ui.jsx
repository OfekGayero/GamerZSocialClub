import { useState } from 'react';
import { Link } from 'react-router-dom';

export const Avatar = ({ icon, size = 'md' }) => <span className={`avatar ${size}`}>{icon}</span>;

export const Badges = ({ items }) => (
  <span className="badges">
    {items.map((item) => (
      <span key={item} className="badge">{item}</span>
    ))}
  </span>
);

export const PlayerRow = ({ player, to, subtitle, children }) => {
  const identity = (
    <>
      <Avatar icon={player.avatar} />
      <span className="grow">
        <strong>{player.username}</strong>
        <small>{player.lastOnline}</small>
        {subtitle && <small className="clip">{subtitle}</small>}
      </span>
      <span className="side">
        <Badges items={player.platforms} />
        <small>🎮 {player.recentGame}</small>
      </span>
    </>
  );
  return (
    <div className="card row">
      {to ? <Link to={to} className="row grow plain">{identity}</Link> : <div className="row grow">{identity}</div>}
      {children && <span className="actions">{children}</span>}
    </div>
  );
};

export const Collapse = ({ title, items }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="card">
      <button className="link" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? '▾' : '▸'} {title} ({items.length})
      </button>
      {open && (items.length ? <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul> : <p className="muted">Nothing here yet.</p>)}
    </div>
  );
};

export const SendBox = ({ placeholder, onSend, label = 'Send' }) => {
  const [text, setText] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };
  return (
    <form className="row sendbox" onSubmit={submit}>
      <input className="grow" value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      <button type="submit">{label}</button>
    </form>
  );
};

export const Select = ({ label, value, onChange, options, any }) => (
  <label>
    {label}
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {any && <option value="">{any}</option>}
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  </label>
);

export const Empty = ({ children }) => <p className="muted card">{children}</p>;
