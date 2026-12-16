import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthHeader from '../components/AuthHeader.tsx';
import IconPicker from '../components/IconPicker.tsx';
import { useStore } from '../hooks/useStore.ts';
import { AVATARS } from '../data/mock.ts';

interface SignupFormData {
  username: string;
  password: string;
  avatar: string;
}

const Signup = () => {
  const { signUp } = useStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<SignupFormData>({ username: '', password: '', avatar: AVATARS[0] });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Derived validation
  const isUsernameValid = formData.username.trim().length > 0;
  const isPasswordValid = formData.password.length >= 4;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    signUp(formData.username.trim(), formData.avatar);
    navigate('/');
  };

  return (
    <>
      <AuthHeader subtitle="Create your gamer account." />
      <form className="card stack" onSubmit={handleSubmit}>
        <label>Username<input name="username" value={formData.username} onChange={handleChange} /></label>
        <label>Password<input type="password" name="password" value={formData.password} onChange={handleChange} /></label>
        {formData.password.length > 0 && !isPasswordValid && <span className="error">At least 4 characters</span>}
        <fieldset>
          <legend>Avatar</legend>
          <IconPicker icons={AVATARS} selected={formData.avatar} onPick={(avatar) => setFormData((prev) => ({ ...prev, avatar }))} />
        </fieldset>
        <button type="submit" disabled={!isUsernameValid || !isPasswordValid}>Sign up</button>
        <Link to="/">Back to login</Link>
      </form>
    </>
  );
};

export default Signup;
