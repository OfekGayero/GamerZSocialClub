import { NavLink } from 'react-router-dom';
import type { NavItem } from '../nav.ts';

interface NavbarProps {
  brand: string;
  items: NavItem[];
  pendingCount?: number;
  onLogout: () => void;
}

const Navbar = ({ brand, items, pendingCount = 0, onLogout }: NavbarProps) => (
  <nav>
    <span className="brand">GamerZ<b>{brand}</b></span>
    {items.map((item) => (
      <NavLink key={item.to} to={item.to} end={item.to === '/' || item.to === '/admin'}>
        <span aria-hidden="true">{item.icon}</span> {item.label}
        {item.to === '/requests' && pendingCount > 0 && <span className="count">{pendingCount}</span>}
      </NavLink>
    ))}
    <button className="ghost" onClick={onLogout}>🚪 Logout</button>
  </nav>
);

export default Navbar;
