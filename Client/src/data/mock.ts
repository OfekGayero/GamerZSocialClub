import type { Group, Message, PlayerGame, Post, Report, User } from '../types.ts';

// Sample data for the mockup. The Node.js API will replace this file.

export const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Switch', 'Mobile'];
export const LANGUAGES = ['Hebrew', 'English', 'Russian', 'Arabic'];
export const HOURS = ['Mornings', 'Afternoons', 'Evenings', 'Nights', 'Weekends'];
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Pro'];
export const GAMES = ['Valorant', 'CS2', 'League of Legends', 'Apex Legends', 'Rocket League', 'Minecraft', 'EA FC'];
export const AVATARS = ['🦊', '🐺', '🐉', '🦉', '🐼', '🦅', '🐙', '🤖', '👾', '🧙'];
export const GROUP_ICONS = ['🎯', '💥', '🏆', '⛏️', '🚗', '⚔️', '🎮', '🔥'];

const game = (name: string, level: number): PlayerGame => ({ name, level });

type Extra = Pick<User, 'description' | 'platforms' | 'languages' | 'hours' | 'games' | 'recentGame' | 'lastOnline'> &
  Partial<Pick<User, 'achievements' | 'challenges' | 'ratings' | 'friends'>>;

const user = (id: string, username: string, avatar: string, extra: Extra): User => ({
  id,
  username,
  avatar,
  achievements: [],
  challenges: [],
  ratings: [],
  friends: [],
  ...extra,
});

export const ME = 'me';

export const users: User[] = [
  user(ME, 'GamerOne', '🤖', {
    description: 'Looking for a calm, chatty team for ranked evenings.',
    platforms: ['PC'],
    languages: ['Hebrew', 'English'],
    hours: ['Evenings', 'Weekends'],
    games: [game('Valorant', 3), game('CS2', 2), game('Rocket League', 2)],
    recentGame: 'Valorant',
    lastOnline: 'Online now',
    achievements: ['First Ace', '100 matches played', 'Team captain'],
    challenges: ['Reach Diamond rank', 'Win 5 matches in a row'],
    ratings: [5, 4, 5],
    friends: ['noa', 'itay'],
  }),
  user('shadow', 'ShadowFox', '🦊', {
    description: 'Duelist main. Mic always on.',
    platforms: ['PC'],
    languages: ['Hebrew', 'English'],
    hours: ['Evenings', 'Nights'],
    games: [game('Valorant', 3), game('CS2', 3), game('Apex Legends', 2)],
    recentGame: 'Valorant',
    lastOnline: '5 minutes ago',
    achievements: ['Clutch master', 'Gold 2'],
    challenges: ['Play 20 ranked matches'],
    ratings: [5, 5, 4, 5],
    friends: ['noa'],
  }),
  user('noa', 'NoaPlays', '🐼', {
    description: 'Weekend player, support enjoyer.',
    platforms: ['PC', 'Switch'],
    languages: ['Hebrew'],
    hours: ['Weekends'],
    games: [game('Valorant', 2), game('League of Legends', 3), game('Minecraft', 2)],
    recentGame: 'League of Legends',
    lastOnline: '2 hours ago',
    achievements: ['500 assists'],
    challenges: ['Master a new champion'],
    ratings: [4, 5, 4],
    friends: [ME, 'shadow', 'maya'],
  }),
  user('itay', 'Itay_GG', '🐺', {
    description: 'Night owl. CS2 and Apex.',
    platforms: ['PC'],
    languages: ['Hebrew', 'English'],
    hours: ['Nights'],
    games: [game('CS2', 4), game('Apex Legends', 3)],
    recentGame: 'CS2',
    lastOnline: 'Yesterday',
    achievements: ['Global Elite', 'MVP x50'],
    challenges: ['Top 500 in Apex'],
    ratings: [4, 3, 4],
    friends: [ME],
  }),
  user('maya', 'MayaQ', '🦉', {
    description: 'Console player, here for fun games.',
    platforms: ['PlayStation'],
    languages: ['English', 'Russian'],
    hours: ['Evenings'],
    games: [game('Valorant', 1), game('EA FC', 3), game('Rocket League', 2)],
    recentGame: 'EA FC',
    lastOnline: '3 days ago',
    achievements: ['League champion'],
    ratings: [4, 4],
    friends: ['noa'],
  }),
  user('dan', 'DragonDan', '🐉', {
    description: 'Builder and redstone engineer.',
    platforms: ['PC', 'Mobile'],
    languages: ['Hebrew'],
    hours: ['Afternoons', 'Weekends'],
    games: [game('Minecraft', 4), game('Rocket League', 3)],
    recentGame: 'Minecraft',
    lastOnline: '1 hour ago',
    achievements: ['Ender Dragon slayer'],
    challenges: ['Finish the mega castle'],
    ratings: [5, 5],
  }),
  user('lior', 'SkyLior', '🦅', {
    description: 'Flex player, happy to fill any role.',
    platforms: ['PC', 'Xbox'],
    languages: ['Hebrew', 'English'],
    hours: ['Evenings', 'Weekends'],
    games: [game('Valorant', 3), game('Rocket League', 3), game('CS2', 2)],
    recentGame: 'Rocket League',
    lastOnline: 'Online now',
    achievements: ['Grand Champion'],
    ratings: [5, 4],
  }),
  user('pixel', 'PixelMage', '🧙', {
    description: 'Casual games after work.',
    platforms: ['Switch', 'Mobile'],
    languages: ['Arabic', 'English'],
    hours: ['Mornings'],
    games: [game('Minecraft', 2), game('EA FC', 1)],
    recentGame: 'Minecraft',
    lastOnline: '1 week ago',
  }),
];

const msg = (id: string, from: string, text: string): Message => ({ id, from, text, vote: 0 });

export const chats: Record<string, Message[]> = {
  noa: [msg('c1', 'noa', 'Ranked on Saturday?'), msg('c2', ME, 'Sure, after 20:00.'), msg('c3', 'noa', 'Perfect, see you then 🎮')],
  itay: [msg('c4', ME, 'gg yesterday'), msg('c5', 'itay', 'gg! Rematch soon')],
};

export const groups: Group[] = [
  {
    id: 'g1', name: 'Valorant Nights', icon: '🎯', game: 'Valorant', platform: 'PC',
    description: 'Evening ranked games with a friendly team. Mic recommended.',
    leader: ME, members: [ME, 'shadow', 'noa', 'lior'], requests: ['maya', 'pixel'],
    board: [msg('b1', 'shadow', 'Who is in tonight at 21:00?'), msg('b2', 'lior', 'Count me in.')],
  },
  {
    id: 'g2', name: 'Headshot Club', icon: '💥', game: 'CS2', platform: 'PC',
    description: 'CS2 practice, aim training and weekly scrims.',
    leader: 'itay', members: ['itay', ME, 'shadow'], requests: [],
    board: [msg('b3', 'itay', 'Scrim on Thursday. Be on time!')],
  },
  {
    id: 'g3', name: 'Block Builders', icon: '⛏️', game: 'Minecraft', platform: 'PC',
    description: 'A shared survival server and big building projects.',
    leader: 'dan', members: ['dan', 'noa', 'pixel'], requests: [],
    board: [msg('b4', 'dan', 'New castle wing is open.')],
  },
  {
    id: 'g4', name: 'Couch Champions', icon: '🏆', game: 'EA FC', platform: 'PlayStation',
    description: 'Weekly EA FC tournaments for console players.',
    leader: 'maya', members: ['maya'], requests: [],
    board: [],
  },
  {
    id: 'g5', name: 'Rocket Squad', icon: '🚗', game: 'Rocket League', platform: 'PC',
    description: 'Relaxed Rocket League matches and weekend tournaments.',
    leader: ME, members: [ME, 'lior'], requests: ['dan', 'itay'],
    board: [msg('b5', 'lior', 'Tournament on Saturday?')],
  },
];

export const posts: Post[] = [
  {
    id: 'p1', author: 'noa', art: '🏅', hue: 280, text: 'Finally hit 500 assists. Support diff!', vote: 0, likes: 6, dislikes: 0,
    comments: [{ id: 'k1', author: 'itay', text: 'Deserved!' }],
  },
  {
    id: 'p2', author: 'itay', art: '🔫', hue: 20, text: 'That 1v4 clutch from last night. Still shaking.', vote: 0, likes: 11, dislikes: 1,
    comments: [{ id: 'k2', author: 'noa', text: 'Clip or it did not happen 😄' }],
  },
];

export const reports: Report[] = [{ id: 'r1', postId: 'p2', reporter: 'noa', reason: 'Offensive content' }];

export const friendRequests: string[] = ['shadow', 'dan', 'lior'];
