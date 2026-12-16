import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import { useStore } from './hooks/useStore.ts';
import { ADMIN_NAV, NAV } from './nav.ts';
import AdminHome from './pages/AdminHome.tsx';
import BrowseGroups from './pages/BrowseGroups.tsx';
import FindPlayers from './pages/FindPlayers.tsx';
import Friends from './pages/Friends.tsx';
import GamePage from './pages/GamePage.tsx';
import GroupMembers from './pages/GroupMembers.tsx';
import GroupPage from './pages/GroupPage.tsx';
import Home from './pages/Home.tsx';
import JoinRequests from './pages/JoinRequests.tsx';
import Login from './pages/Login.tsx';
import ManageGames from './pages/ManageGames.tsx';
import ManageUsers from './pages/ManageUsers.tsx';
import Messages from './pages/Messages.tsx';
import MyGroups from './pages/MyGroups.tsx';
import MyProfile from './pages/MyProfile.tsx';
import NotFound from './pages/NotFound.tsx';
import PlayerProfile from './pages/PlayerProfile.tsx';
import Posts from './pages/Posts.tsx';
import ReportedPosts from './pages/ReportedPosts.tsx';
import Requests from './pages/Requests.tsx';
import ResetPassword from './pages/ResetPassword.tsx';
import Signup from './pages/Signup.tsx';

const App = () => {
  const { loggedIn, role, logout, pendingCount } = useStore();

  if (!loggedIn) {
    return (
      <main className="auth">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/reset" element={<ResetPassword />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    );
  }

  if (role === 'admin') {
    return (
      <div className="shell">
        <Navbar brand="Admin" items={ADMIN_NAV} onLogout={logout} />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/admin" replace />} />
            <Route path="/admin" element={<AdminHome />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/content" element={<ReportedPosts />} />
            <Route path="/admin/games" element={<ManageGames />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    );
  }

  return (
    <div className="shell">
      <Navbar brand="Club" items={NAV} pendingCount={pendingCount} onLogout={logout} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/find" element={<FindPlayers />} />
          <Route path="/players/:id" element={<PlayerProfile />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/games/:id" element={<GamePage />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/messages/:id" element={<Messages />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/groups" element={<MyGroups />} />
          <Route path="/browse" element={<BrowseGroups />} />
          <Route path="/groups/:id" element={<GroupPage />} />
          <Route path="/groups/:id/members" element={<GroupMembers />} />
          <Route path="/groups/:id/requests" element={<JoinRequests />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
