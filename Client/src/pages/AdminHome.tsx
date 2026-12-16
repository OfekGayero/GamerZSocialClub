import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore.ts';
import { ADMIN_NAV } from '../nav.ts';

const AdminHome = () => {
  const { reports } = useStore();

  return (
    <>
      <h1>Admin Home</h1>
      <div className="grid tiles">
        {ADMIN_NAV.slice(1).map((item) => (
          <Link key={item.to} to={item.to} className="card tile plain">
            <span>{item.icon}</span>
            {item.label}
            {item.to === '/admin/content' && reports.length > 0 && <small className="count">{reports.length}</small>}
          </Link>
        ))}
      </div>
    </>
  );
};

export default AdminHome;
