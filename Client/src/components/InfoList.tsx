interface InfoListProps {
  title: string;
  items: string[];
}

const InfoList = ({ title, items }: InfoListProps) => (
  <div className="card">
    <h2>{title}</h2>
    {items.length > 0 ? (
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    ) : (
      <p className="muted">Nothing here yet.</p>
    )}
  </div>
);

export default InfoList;
