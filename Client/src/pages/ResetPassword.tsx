import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthHeader from '../components/AuthHeader.tsx';
import { useStore } from '../hooks/useStore.ts';

const ResetPassword = () => {
  const { showNotice } = useStore();
  const navigate = useNavigate();
  const [username, setUsername] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    showNotice(`If "${username.trim()}" exists, reset instructions were sent.`);
    navigate('/');
  };

  return (
    <>
      <AuthHeader subtitle="Recover your account." />
      <form className="card stack" onSubmit={handleSubmit}>
        <label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} /></label>
        <button type="submit" disabled={username.trim().length === 0}>Reset password</button>
        <Link to="/">Back to login</Link>
      </form>
    </>
  );
};

export default ResetPassword;
