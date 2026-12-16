import { useState } from 'react';

interface CollapseProps {
  title: string;
  items: string[];
}

const Collapse = ({ title, items }: CollapseProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="card">
      <button className="link" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
        {isOpen ? '▾' : '▸'} {title} ({items.length})
      </button>
      {isOpen &&
        (items.length > 0 ? (
          <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
        ) : (
          <p className="muted">Nothing here yet.</p>
        ))}
    </div>
  );
};

export default Collapse;
