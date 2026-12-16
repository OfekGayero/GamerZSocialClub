export interface NavItem {
  to: string;
  icon: string;
  label: string;
}

export const NAV: NavItem[] = [
  { to: '/', icon: '🏠', label: 'Home' },
  { to: '/find', icon: '🔍', label: 'Find Players' },
  { to: '/profile', icon: '🪪', label: 'Gamer Info' },
  { to: '/friends', icon: '🤝', label: 'Friends' },
  { to: '/groups', icon: '👥', label: 'Groups' },
  { to: '/browse', icon: '🧭', label: 'Browse Groups' },
  { to: '/posts', icon: '📰', label: 'Posts' },
  { to: '/requests', icon: '📨', label: 'Requests' },
];

export const ADMIN_NAV: NavItem[] = [
  { to: '/admin', icon: '🏠', label: 'Admin Home' },
  { to: '/admin/users', icon: '👤', label: 'Manage Users' },
  { to: '/admin/content', icon: '🚩', label: 'Reported Posts' },
  { to: '/admin/games', icon: '🎮', label: 'Manage Games' },
];
