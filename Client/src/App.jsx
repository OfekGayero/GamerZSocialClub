import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useStore } from './state/store.jsx';
import { NAV } from './nav.js';
import { Welcome, Signup, ResetPassword } from './pages/Auth.jsx';
import Home from './pages/Home.jsx';
import { FindPlayers, Player } from './pages/Players.jsx';
import MyProfile from './pages/Profile.jsx';
import { Friends, Messages } from './pages/Friends.jsx';
import Posts from './pages/Posts.jsx';
import { MyGroups, BrowseGroups, Group, Members, JoinRequests } from './pages/Groups.jsx';
import Requests from './pages/Requests.jsx';

export default function App() {
  const { loggedIn, logout, pendingCount } = useStore();
  const { pathname } = useLocation();

  if (!loggedIn) {
    return (
      <main className="auth">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/reset" element={<ResetPassword />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    );
  }

  return (
    <div className="shell">
      <nav>
        <span className="brand">GamerZ<b>Club</b></span>
        {NAV.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/'}>
            <span aria-hidden="true">{item.icon}</span> {item.label}
            {item.to === '/requests' && pendingCount > 0 && <span className="count">{pendingCount}</span>}
          </NavLink>
        ))}
        <button className="ghost" onClick={logout}>🚪 Logout</button>
      </nav>
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/find" element={<FindPlayers />} />
          <Route path="/players/:id" element={<Player />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/messages/:id" element={<Messages />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/groups" element={<MyGroups />} />
          <Route path="/browse" element={<BrowseGroups />} />
          <Route path="/groups/:id" element={<Group />} />
          <Route path="/groups/:id/members" element={<Members />} />
          <Route path="/groups/:id/requests" element={<JoinRequests />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
