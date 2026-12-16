import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthHeader from '../components/AuthHeader.tsx';
import { useStore } from '../hooks/useStore.ts';
import type { Role } from '../types.ts';

interface LoginFormData {
  username: string;
  password: string;
  role: Role;
}

const Login = () => {
  const { login, users, blocked, notice } = useStore();
  const [formData, setFormData] = useState<LoginFormData>({ username: '', password: '', role: 'user' });
  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const isFormValid = formData.username.trim().length > 0 && formData.password.length > 0;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const username = formData.username.trim();
    if (formData.role === 'user' && users.some((u) => blocked.includes(u.id) && u.username === username)) {
      setError('This account is blocked.');
      return;
    }
    login(username, formData.role);
  };

  return (
    <>
      <AuthHeader subtitle="Find your next teammate." />
      {notice && <p className="notice" role="status">{notice}</p>}
      <form className="card stack" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <fieldset>
          <legend>Log in as</legend>
          <label className="check">
            <input type="radio" name="role" value="user" checked={formData.role === 'user'} onChange={handleChange} />
            User
          </label>
          <label className="check">
            <input type="radio" name="role" value="admin" checked={formData.role === 'admin'} onChange={handleChange} />
            Admin
          </label>
        </fieldset>
        {error && <p className="notice" role="alert">{error}</p>}
        <label>Username<input name="username" value={formData.username} onChange={handleChange} /></label>
        <label>Password<input type="password" name="password" value={formData.password} onChange={handleChange} /></label>
        <button type="submit" disabled={!isFormValid}>Log in</button>
        <Link to="/reset">Recover account</Link>
        <small className="muted">Mockup: any username and password work.</small>
      </form>
      <p>New here? <Link to="/signup">Create an account</Link></p>
    </>
  );
};

export default Login;
