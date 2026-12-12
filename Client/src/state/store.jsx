import { createContext, useContext, useEffect, useState } from 'react';
import * as mock from '../data/mock.js';

const KEY = 'gsc-mockup-v2';
const StoreContext = createContext(null);

const initial = () => ({
  loggedIn: false,
  signup: null,
  users: mock.users,
  chats: mock.chats,
  groups: mock.groups,
  posts: mock.posts,
  friendRequests: mock.friendRequests,
  sentRequests: [],
  myRatings: {},
});

function load() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? initial();
  } catch {
    return initial();
  }
}

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => sessionStorage.setItem(KEY, JSON.stringify(state)), [state]);

  const patchUser = (s, id, change) => s.users.map((u) => (u.id === id ? { ...u, ...change(u) } : u));
  const patchGroup = (s, id, change) => s.groups.map((g) => (g.id === id ? { ...g, ...change(g) } : g));
  const patchPost = (s, id, change) => s.posts.map((p) => (p.id === id ? { ...p, ...change(p) } : p));
  const toggleVote = (current, vote) => (current === vote ? 0 : vote);

  const actions = {
    // Passwords are never stored in the mockup.
    signup: (username, avatar) => setState((s) => ({ ...s, signup: { username, avatar } })),
    login: (username) =>
      setState((s) => ({
        ...s,
        loggedIn: true,
        users: patchUser(s, mock.ME, () => (s.signup?.username === username ? s.signup : { username })),
      })),
    logout: () => setState((s) => ({ ...s, loggedIn: false })),
    saveProfile: (profile) => setState((s) => ({ ...s, users: patchUser(s, mock.ME, () => profile) })),

    sendFriendRequest: (id) => setState((s) => ({ ...s, sentRequests: [...s.sentRequests, id] })),
    answerFriendRequest: (id, accept) =>
      setState((s) => {
        let users = s.users;
        if (accept) {
          users = patchUser({ users }, mock.ME, (u) => ({ friends: [...u.friends, id] }));
          users = patchUser({ users }, id, (u) => ({ friends: [...u.friends, mock.ME] }));
        }
        return { ...s, users, friendRequests: s.friendRequests.filter((r) => r !== id) };
      }),
    ratePlayer: (id, stars) =>
      setState((s) => {
        const previous = s.myRatings[id];
        return {
          ...s,
          myRatings: { ...s.myRatings, [id]: stars },
          users: patchUser(s, id, (u) => {
            const ratings = [...u.ratings];
            if (previous) ratings.splice(ratings.lastIndexOf(previous), 1);
            return { ratings: [...ratings, stars] };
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
        posts: [{ id: newId(), author: mock.ME, art, hue: 200, text, vote: 0, likes: 0, dislikes: 0, comments: [] }, ...s.posts],
      })),
    votePost: (id, vote) => setState((s) => ({ ...s, posts: patchPost(s, id, (p) => ({ vote: toggleVote(p.vote, vote) })) })),
    addComment: (id, text) =>
      setState((s) => ({
        ...s,
        posts: patchPost(s, id, (p) => ({ comments: [...p.comments, { id: newId(), author: mock.ME, text }] })),
      })),

    createGroup: (data) =>
      setState((s) => ({
        ...s,
        groups: [...s.groups, { ...data, id: newId(), leader: mock.ME, members: [mock.ME], requests: [], board: [] }],
      })),
    requestToJoin: (id) => setState((s) => ({ ...s, groups: patchGroup(s, id, (g) => ({ requests: [...g.requests, mock.ME] })) })),
    answerJoinRequest: (groupId, userId, accept) =>
      setState((s) => ({
        ...s,
        groups: patchGroup(s, groupId, (g) => ({
          requests: g.requests.filter((r) => r !== userId),
          members: accept ? [...g.members, userId] : g.members,
        })),
      })),
    removeMember: (groupId, userId) =>
      setState((s) => ({ ...s, groups: patchGroup(s, groupId, (g) => ({ members: g.members.filter((m) => m !== userId) })) })),
    postToBoard: (groupId, text) =>
      setState((s) => ({
        ...s,
        groups: patchGroup(s, groupId, (g) => ({ board: [...g.board, { id: newId(), from: mock.ME, text }] })),
      })),
  };

  const me = state.users.find((u) => u.id === mock.ME);
  const userById = (id) => state.users.find((u) => u.id === id);
  const pendingCount =
    state.friendRequests.length +
    state.groups.filter((g) => g.leader === mock.ME).reduce((sum, g) => sum + g.requests.length, 0);

  return (
    <StoreContext.Provider value={{ ...state, ...actions, me, userById, pendingCount }}>{children}</StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
