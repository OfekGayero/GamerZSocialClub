import React, { useState } from 'react';
import CheckGroup from './CheckGroup.tsx';
import IconPicker from './IconPicker.tsx';
import Select from './Select.tsx';
import { useStore } from '../hooks/useStore.ts';
import { AVATARS, HOURS, LANGUAGES, LEVELS, PLATFORMS } from '../data/mock.ts';
import { GAME_INFO } from '../data/gameInfo.ts';
import type { PlayerGame, User } from '../types.ts';

// One item per line, without empty lines or duplicates
const clean = (lines: string[]) => [...new Set(lines.map((l) => l.trim()).filter((l) => l.length > 0))];

const ProfileForm = ({ initialData, onDone }: { initialData: User; onDone: () => void }) => {
  const { saveProfile, games } = useStore();
  const [formData, setFormData] = useState<User>(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // For the fields that are not a single string (arrays, avatar)
  const setField = (key: keyof User, value: string | string[] | PlayerGame[]) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const toggleGame = (name: string) => {
    const next: PlayerGame[] = formData.games.some((g) => g.name === name)
      ? formData.games.filter((g) => g.name !== name)
      : [...formData.games, { name, level: 1 }];
    setField('games', next);
  };

  const setLevel = (name: string, level: number) =>
    setField('games', formData.games.map((g) => (g.name === name ? { ...g, level } : g)));

  const isFormValid = formData.username.trim().length > 0;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const recentGame = formData.games.some((g) => g.name === formData.recentGame)
      ? formData.recentGame
      : (formData.games[0]?.name ?? '');
    saveProfile({
      ...formData,
      recentGame,
      challenges: clean(formData.challenges),
    });
    onDone();
  };

  return (
    <form className="card stack" onSubmit={handleSubmit}>
      <fieldset>
        <legend>Avatar</legend>
        <IconPicker icons={AVATARS} selected={formData.avatar} onPick={(avatar) => setField('avatar', avatar)} />
      </fieldset>
      <label>Username<input name="username" value={formData.username} onChange={handleChange} /></label>
      {!isFormValid && <span className="error">Username is required</span>}
      <label>Description<textarea name="description" rows={3} value={formData.description} onChange={handleChange} /></label>
      <fieldset>
        <legend>Games played and level</legend>
        {games.map((name) => {
          const mine = formData.games.find((g) => g.name === name);
          return (
            <div key={name} className="row">
              <label className="check grow">
                <input type="checkbox" checked={mine !== undefined} onChange={() => toggleGame(name)} />
                {name}
              </label>
              {mine && (
                <select aria-label={`${name} level`} value={mine.level} onChange={(e) => setLevel(name, Number(e.target.value))}>
                  {LEVELS.map((level, index) => <option key={level} value={index + 1}>{level}</option>)}
                </select>
              )}
            </div>
          );
        })}
      </fieldset>
      {formData.games.length > 0 && (
        <Select label="Most recent game" name="recentGame" value={formData.recentGame} options={formData.games.map((g) => g.name)} onChange={handleChange} />
      )}
      <CheckGroup label="Platforms" options={PLATFORMS} selected={formData.platforms} onChange={(v) => setField('platforms', v)} />
      <CheckGroup label="Active hours" options={HOURS} selected={formData.hours} onChange={(v) => setField('hours', v)} />
      <CheckGroup label="Languages" options={LANGUAGES} selected={formData.languages} onChange={(v) => setField('languages', v)} />
      {formData.games
        .filter((g) => (GAME_INFO[g.name]?.achievements.length ?? 0) > 0)
        .map((g) => {
          const { achievements } = GAME_INFO[g.name];
          return (
            <details key={g.name}>
              <summary>
                {g.name} achievements ({achievements.filter((a) => formData.achievements.includes(a.id)).length} of {achievements.length})
              </summary>
              <CheckGroup
                label="Unlocked"
                options={achievements.map((a) => a.id)}
                labelOf={(id) => achievements.find((a) => a.id === id)?.name ?? id}
                selected={formData.achievements}
                onChange={(v) => setField('achievements', v)}
              />
            </details>
          );
        })}
      <label>
        Challenges (one per line)
        <textarea rows={3} value={formData.challenges.join('\n')} onChange={(e) => setField('challenges', e.target.value.split('\n'))} />
      </label>
      <div className="row">
        <button type="submit" disabled={!isFormValid}>Save</button>
        <button type="button" className="ghost" onClick={onDone}>Cancel</button>
      </div>
    </form>
  );
};

export default ProfileForm;
