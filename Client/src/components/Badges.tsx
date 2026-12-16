const Badges = ({ items }: { items: string[] }) => (
  <span className="badges">
    {items.map((item) => (
      <span key={item} className="badge">{item}</span>
    ))}
  </span>
);

export default Badges;
