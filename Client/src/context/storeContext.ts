import { createContext } from 'react';
import type { Group, GroupFormData, Message, Post, Report, Role, User } from '../types.ts';

export interface StoreState {
  loggedIn: boolean;
  role: Role;
  notice: string; // a message shown on the login screen
  blocked: string[];
  games: string[];
  reports: Report[];
  signup: Pick<User, 'username' | 'avatar'> | null;
  users: User[];
  chats: Record<string, Message[]>;
  groups: Group[];
  posts: Post[];
  friendRequests: string[];
  sentRequests: string[];
  myRatings: Record<string, number>;
}

export interface StoreActions {
  signUp: (username: string, avatar: string) => void;
  showNotice: (notice: string) => void;
  login: (username: string, role: Role) => void;
  logout: () => void;
  saveProfile: (profile: User) => void;
  toggleBlock: (userId: string) => void;
  reportPost: (postId: string, reason: string) => void;
  dismissReport: (reportId: string) => void;
  deletePost: (postId: string) => void;
  addGame: (name: string) => void;
  renameGame: (from: string, to: string) => void;
  removeGame: (name: string) => void;
  sendFriendRequest: (userId: string) => void;
  answerFriendRequest: (userId: string, accept: boolean) => void;
  ratePlayer: (userId: string, stars: number) => void;
  sendMessage: (userId: string, text: string) => void;
  voteMessage: (userId: string, messageId: string, vote: number) => void;
  addPost: (text: string, art: string) => void;
  votePost: (postId: string, vote: number) => void;
  addComment: (postId: string, text: string) => void;
  createGroup: (data: GroupFormData) => void;
  requestToJoin: (groupId: string) => void;
  answerJoinRequest: (groupId: string, userId: string, accept: boolean) => void;
  removeMember: (groupId: string, userId: string) => void;
  postToBoard: (groupId: string, text: string) => void;
}

export interface Store extends StoreState, StoreActions {
  me: User;
  userById: (userId: string) => User | undefined;
  pendingCount: number;
}

export const StoreContext = createContext<Store | null>(null);
