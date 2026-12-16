import React, { useState } from 'react';
import IconPicker from './IconPicker.tsx';
import Select from './Select.tsx';
import { useStore } from '../hooks/useStore.ts';
import { GROUP_ICONS, PLATFORMS } from '../data/mock.ts';
import type { GroupFormData } from '../types.ts';

const GroupForm = ({ onDone }: { onDone: () => void }) => {
  const { createGroup, games } = useStore();
  const [formData, setFormData] = useState<GroupFormData>({
    name: '',
    description: '',
    icon: GROUP_ICONS[0],
    game: games[0],
    platform: PLATFORMS[0],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Derived validation
  const isFormValid = formData.name.trim().length > 0 && formData.description.trim().length > 0;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createGroup({ ...formData, name: formData.name.trim() });
    onDone();
  };

  return (
    <form className="card stack" onSubmit={handleSubmit}>
      <label>Title<input name="name" value={formData.name} onChange={handleChange} /></label>
      <label>Description<textarea name="description" rows={2} value={formData.description} onChange={handleChange} /></label>
      <IconPicker icons={GROUP_ICONS} selected={formData.icon} onPick={(icon) => setFormData((prev) => ({ ...prev, icon }))} />
      <div className="filters">
        <Select label="Game" name="game" value={formData.game} options={games} onChange={handleChange} />
        <Select label="Platform" name="platform" value={formData.platform} options={PLATFORMS} onChange={handleChange} />
      </div>
      <button type="submit" disabled={!isFormValid}>Create</button>
    </form>
  );
};

export default GroupForm;
