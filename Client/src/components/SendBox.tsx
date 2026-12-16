import React, { useState } from 'react';

interface SendBoxProps {
  placeholder: string;
  label?: string;
  onSend: (text: string) => void;
}

const SendBox = ({ placeholder, label = 'Send', onSend }: SendBoxProps) => {
  const [text, setText] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <form className="row sendbox" onSubmit={handleSubmit}>
      <input
        className="grow"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <button type="submit">{label}</button>
    </form>
  );
};

export default SendBox;
