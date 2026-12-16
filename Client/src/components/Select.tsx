import React from 'react';

interface SelectProps {
  label: string;
  name?: string;
  value: string;
  options: string[];
  any?: string; // text of the "no filter" option
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Select = ({ label, name, value, options, any, onChange }: SelectProps) => (
  <label>
    {label}
    <select name={name} value={value} onChange={onChange}>
      {any && <option value="">{any}</option>}
      {options.map((option) => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  </label>
);

export default Select;
