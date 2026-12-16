export type Role = 'user' | 'admin';

export interface PlayerGame {
  name: string;
  level: number; // 1-4, an index into LEVELS + 1
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  description: string;
  platforms: string[];
  languages: string[];
  hours: string[];
  games: PlayerGame[];
  recentGame: string;
  lastOnline: string;
  achievements: string[];
  challenges: string[];
  ratings: number[];
  friends: string[];
}

export interface Achievement {
  id: string; // 'game-id:name', this is what a player's unlocked list holds
  name: string;
  description: string;
  icon: string; // image address, '' when there is none
  // A missing value means the achievement does not exist on that system
  xbox?: number; // gamerscore
  psn?: TrophyTier;
  steam?: number; // percent of all players who unlocked it
}

export type System = 'xbox' | 'psn' | 'steam';
export type TrophyTier = 'bronze' | 'silver' | 'gold';

export interface SystemTotals {
  xbox?: { count: number; gamerscore: number };
  psn?: { count: number; bronze: number; silver: number; gold: number; platinum: number };
  steam?: { count: number };
}

export interface GameInfo {
  id: string; // used in the /games/:id route
  publisher: string;
  cover: string;
  hero: string;
  source: string;
  totals: SystemTotals;
  pcSystem?: System; // only when PC players do not use Steam for this game
  achievements: Achievement[];
}

// A game as written in the data files, before the ids are added
export type RawGameInfo = Omit<GameInfo, 'achievements'> & { achievements: Omit<Achievement, 'id'>[] };

export interface Message {
  id: string;
  from: string;
  text: string;
  vote: number;
}

export interface Group {
  id: string;
  name: string;
  icon: string;
  game: string;
  platform: string;
  description: string;
  leader: string;
  members: string[];
  requests: string[];
  board: Message[];
}

// The create form edits only these fields, the rest are set by the app
export type GroupFormData = Pick<Group, 'name' | 'description' | 'icon' | 'game' | 'platform'>;

export interface PostComment {
  id: string;
  author: string;
  text: string;
}

export interface Post {
  id: string;
  author: string;
  art: string;
  hue: number;
  text: string;
  vote: number;
  likes: number;
  dislikes: number;
  comments: PostComment[];
}

export interface Report {
  id: string;
  postId: string;
  reporter: string;
  reason: string;
}
