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
