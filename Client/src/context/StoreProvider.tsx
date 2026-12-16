import React, { useEffect, useState } from 'react';
import { StoreContext, type StoreActions, type StoreState } from './storeContext.ts';
import * as mock from '../data/mock.ts';
import type { Group, Post, User } from '../types.ts';

const STORAGE_KEY = 'gsc-mockup-v2';

const INITIAL_STATE: StoreState = {
  loggedIn: false,
  role: 'user',
  notice: '',
  blocked: [],
  games: mock.GAMES,
  reports: mock.reports,
  signup: null,
  users: mock.users,
  chats: mock.chats,
  groups: mock.groups,
  posts: mock.posts,
  friendRequests: mock.friendRequests,
  sentRequests: [],
  myRatings: {},
};

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
const toggleVote = (current: number, vote: number) => (current === vote ? 0 : vote);

// Update one item of an array without mutating it
const patchUser = (users: User[], id: string, change: (user: User) => Partial<User>) =>
  users.map((u) => (u.id === id ? { ...u, ...change(u) } : u));
const patchGroup = (groups: Group[], id: string, change: (group: Group) => Partial<Group>) =>
  groups.map((g) => (g.id === id ? { ...g, ...change(g) } : g));
const patchPost = (posts: Post[], id: string, change: (post: Post) => Partial<Post>) =>
  posts.map((p) => (p.id === id ? { ...p, ...change(p) } : p));

const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  // Lazy initializer: reads localStorage only on the first render
  const [state, setState] = useState<StoreState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...INITIAL_STATE, ...(JSON.parse(saved) as Partial<StoreState>) } : INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const actions: StoreActions = {
    // Passwords are never stored in the mockup.
    signUp: (username, avatar) =>
      setState((s) => ({ ...s, signup: { username, avatar }, notice: 'Account created. You can log in now.' })),
    showNotice: (notice) => setState((s) => ({ ...s, notice })),
    login: (username, role) =>
      setState((s) => ({
        ...s,
        loggedIn: true,
        role,
        notice: '',
        // The admin is a separate account, so it leaves the player profile alone.
        users:
          role === 'admin'
            ? s.users
            : patchUser(s.users, mock.ME, () => (s.signup?.username === username ? s.signup : { username })),
      })),
    logout: () => setState((s) => ({ ...s, loggedIn: false })),
    saveProfile: (profile) => setState((s) => ({ ...s, users: patchUser(s.users, mock.ME, () => profile) })),

    toggleBlock: (id) =>
      setState((s) => ({
        ...s,
        blocked: s.blocked.includes(id) ? s.blocked.filter((b) => b !== id) : [...s.blocked, id],
      })),
    reportPost: (postId, reason) =>
      setState((s) => ({ ...s, reports: [...s.reports, { id: newId(), postId, reporter: mock.ME, reason }] })),
    dismissReport: (id) => setState((s) => ({ ...s, reports: s.reports.filter((r) => r.id !== id) })),
    deletePost: (id) =>
      setState((s) => ({
        ...s,
        posts: s.posts.filter((p) => p.id !== id),
        reports: s.reports.filter((r) => r.postId !== id),
      })),
    addGame: (name) =>
      setState((s) =>
        s.games.some((g) => g.toLowerCase() === name.toLowerCase()) ? s : { ...s, games: [...s.games, name] }
      ),
    renameGame: (from, to) =>
      setState((s) => {
        const swap = (name: string) => (name === from ? to : name);
        return {
          ...s,
          games: s.games.map(swap),
          users: s.users.map((u) => ({
            ...u,
            recentGame: swap(u.recentGame),
            games: u.games.map((g) => ({ ...g, name: swap(g.name) })),
          })),
          groups: s.groups.map((g) => ({ ...g, game: swap(g.game) })),
        };
      }),
    removeGame: (name) => setState((s) => ({ ...s, games: s.games.filter((g) => g !== name) })),

    sendFriendRequest: (id) => setState((s) => ({ ...s, sentRequests: [...s.sentRequests, id] })),
    answerFriendRequest: (id, accept) =>
      setState((s) => {
        let users = s.users;
        if (accept) {
          users = patchUser(users, mock.ME, (u) => ({ friends: [...u.friends, id] }));
          users = patchUser(users, id, (u) => ({ friends: [...u.friends, mock.ME] }));
        }
        return { ...s, users, friendRequests: s.friendRequests.filter((r) => r !== id) };
      }),
    ratePlayer: (id, stars) =>
      setState((s) => {
        const previous = s.myRatings[id];
        return {
          ...s,
          myRatings: { ...s.myRatings, [id]: stars },
          users: patchUser(s.users, id, (u) => {
            // Replace my earlier rating instead of counting me twice
            const old = previous ? u.ratings.lastIndexOf(previous) : -1;
            return { ratings: [...u.ratings.filter((_, index) => index !== old), stars] };
          }),
        };
      }),

    sendMessage: (userId, text) =>
      setState((s) => ({
        ...s,
        chats: { ...s.chats, [userId]: [...(s.chats[userId] ?? []), { id: newId(), from: mock.ME, text, vote: 0 }] },
      })),
    voteMessage: (userId, messageId, vote) =>
      setState((s) => ({
        ...s,
        chats: {
          ...s.chats,
          [userId]: s.chats[userId].map((m) => (m.id === messageId ? { ...m, vote: toggleVote(m.vote, vote) } : m)),
        },
      })),

    addPost: (text, art) =>
      setState((s) => ({
        ...s,
        posts: [
          { id: newId(), author: mock.ME, art, hue: 200, text, vote: 0, likes: 0, dislikes: 0, comments: [] },
          ...s.posts,
        ],
      })),
    votePost: (id, vote) =>
      setState((s) => ({ ...s, posts: patchPost(s.posts, id, (p) => ({ vote: toggleVote(p.vote, vote) })) })),
    addComment: (id, text) =>
      setState((s) => ({
        ...s,
        posts: patchPost(s.posts, id, (p) => ({
          comments: [...p.comments, { id: newId(), author: mock.ME, text }],
        })),
      })),

    createGroup: (data) =>
      setState((s) => ({
        ...s,
        groups: [...s.groups, { ...data, id: newId(), leader: mock.ME, members: [mock.ME], requests: [], board: [] }],
      })),
    requestToJoin: (id) =>
      setState((s) => ({ ...s, groups: patchGroup(s.groups, id, (g) => ({ requests: [...g.requests, mock.ME] })) })),
    answerJoinRequest: (groupId, userId, accept) =>
      setState((s) => ({
        ...s,
        groups: patchGroup(s.groups, groupId, (g) => ({
          requests: g.requests.filter((r) => r !== userId),
          members: accept ? [...g.members, userId] : g.members,
        })),
      })),
    removeMember: (groupId, userId) =>
      setState((s) => ({
        ...s,
        groups: patchGroup(s.groups, groupId, (g) => ({ members: g.members.filter((m) => m !== userId) })),
      })),
    postToBoard: (groupId, text) =>
      setState((s) => ({
        ...s,
        groups: patchGroup(s.groups, groupId, (g) => ({
          board: [...g.board, { id: newId(), from: mock.ME, text, vote: 0 }],
        })),
      })),
  };

  const userById = (id: string) => state.users.find((u) => u.id === id);
  const me = userById(mock.ME) ?? mock.users[0];
  const pendingCount =
    state.friendRequests.length +
    state.groups.filter((g) => g.leader === mock.ME).reduce((sum, g) => sum + g.requests.length, 0);

  return (
    <StoreContext.Provider value={{ ...state, ...actions, me, userById, pendingCount }}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreProvider;
