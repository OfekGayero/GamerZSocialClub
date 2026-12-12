import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../state/store.jsx';
import { AVATARS } from '../data/mock.js';

const Title = ({ children }) => (
  <header>
    <h1>GamerZ<b>Club</b></h1>
    <p className="muted">{children}</p>
  </header>
);

export function Welcome() {
  const { login } = useStore();
  const notice = useLocation().state?.notice;
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (username.trim() && password) login(username.trim());
  };

  return (
    <>
      <Title>Find your next teammate.</Title>
      {notice && <p className="notice" role="status">{notice}</p>}
      <form className="card stack" onSubmit={submit}>
        <h2>Login</h2>
        <label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        <button type="submit">Log in</button>
        <Link to="/reset">Recover account</Link>
        <small className="muted">Mockup: any username and password work.</small>
      </form>
      <p>New here? <Link to="/signup">Create an account</Link></p>
    </>
  );
}

export function Signup() {
  const { signup } = useStore();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0]);

  const submit = (e) => {
    e.preventDefault();
    signup(username.trim(), avatar);
    navigate('/', { state: { notice: 'Account created. You can log in now.' } });
  };

  return (
    <>
      <Title>Create your gamer account.</Title>
      <form className="card stack" onSubmit={submit}>
        <label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} required pattern=".*\S.*" /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={4} /></label>
        <fieldset>
          <legend>Avatar</legend>
          {AVATARS.map((a) => (
            <button type="button" key={a} className={`pick ${a === avatar ? 'on' : ''}`} aria-pressed={a === avatar} onClick={() => setAvatar(a)}>{a}</button>
          ))}
        </fieldset>
        <button type="submit">Sign up</button>
        <Link to="/">Back to login</Link>
      </form>
    </>
  );
}

export function ResetPassword() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');

  const submit = (e) => {
    e.preventDefault();
    navigate('/', { state: { notice: `If "${username.trim()}" exists, reset instructions were sent.` } });
  };

  return (
    <>
      <Title>Recover your account.</Title>
      <form className="card stack" onSubmit={submit}>
        <label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} required /></label>
        <button type="submit">Reset password</button>
        <Link to="/">Back to login</Link>
      </form>
    </>
  );
}
