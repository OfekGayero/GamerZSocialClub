import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar.tsx';
import { useStore } from '../hooks/useStore.ts';
import { ME } from '../data/mock.ts';
import { NAV } from '../nav.ts';

const Home = () => {
  const { me, groups, pendingCount } = useStore();
  const myGroups = groups.filter((g) => g.members.includes(ME));

  return (
    <>
      <div className="row">
        <Avatar icon={me.avatar} size="lg" />
        <div className="grow">
          <h1>Hi, {me.username}</h1>
          <p className="muted">Last played: {me.recentGame || 'Nothing yet'}</p>
        </div>
      </div>
      <div className="grid tiles">
        {NAV.slice(1).map((item) => (
          <Link key={item.to} to={item.to} className="card tile plain">
            <span>{item.icon}</span>
            {item.label}
            {item.to === '/requests' && pendingCount > 0 && <small className="count">{pendingCount}</small>}
          </Link>
        ))}
      </div>
      <h2>Your groups</h2>
      {myGroups.map((g) => (
        <Link key={g.id} to={`/groups/${g.id}`} className="card row plain">
          <Avatar icon={g.icon} />
          <strong className="grow">{g.name}</strong>
          <small>{g.game}</small>
        </Link>
      ))}
    </>
  );
};

export default Home;
