import { AAA_GAMES } from './aaaGames.ts';
import type { Group, Message, PlayerGame, Post, Report, User } from '../types.ts';

// Sample data for the mockup. The Node.js API will replace this file.

export const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Switch', 'Mobile'];
export const LANGUAGES = ['Hebrew', 'English', 'Russian', 'Arabic'];
export const HOURS = ['Mornings', 'Afternoons', 'Evenings', 'Nights', 'Weekends'];
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Pro'];
export const GAMES = ['Valorant', 'CS2', 'League of Legends', 'Apex Legends', 'Rocket League', 'Minecraft', 'EA FC', ...Object.keys(AAA_GAMES)];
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
    games: [game('Valorant', 3), game('CS2', 2), game('Rocket League', 2), game("Elden Ring", 2), game("Cyberpunk 2077", 3), game("Red Dead Redemption 2", 4), game("Halo Infinite", 1), game("Baldur's Gate 3", 2), game("Forza Horizon 5", 3)],
    recentGame: 'Valorant',
    lastOnline: 'Online now',
    achievements: ["elden-ring:Legendary Ashen Remains", "cyberpunk-2077:Stanislavski's Method", "cyberpunk-2077:Christmas Tree Attack", "cyberpunk-2077:The World", "red-dead-redemption-2:Trusty Steed", "red-dead-redemption-2:Take From the Rich", "red-dead-redemption-2:It was THIS Big!", "halo-infinite:Humble Beginnings", "halo-infinite:Peak Performance", "baldurs-gate-3:Bedrolls and Breakfast", "baldurs-gate-3:Roleplayer", "baldurs-gate-3:Fists of Fury", "forza-horizon-5:Welcome to México", "forza-horizon-5:Manufacturer Affinity", "forza-horizon-5:This Is The Way", "rocket-league:First-Timer", "rocket-league:Triple Threat", "rocket-league:Winner"],
    challenges: ['Reach Diamond rank', 'Win 5 matches in a row'],
    ratings: [5, 4, 5],
    friends: ['noa', 'itay'],
  }),
  user('shadow', 'ShadowFox', '🦊', {
    description: 'Duelist main. Mic always on.',
    platforms: ['PC'],
    languages: ['Hebrew', 'English'],
    hours: ['Evenings', 'Nights'],
    games: [game('Valorant', 3), game('CS2', 3), game('Apex Legends', 2), game("Call of Duty", 3), game("Rainbow Six Siege", 4), game("Battlefield 6", 1), game("DOOM Eternal", 2), game("Elden Ring", 3)],
    recentGame: 'Valorant',
    lastOnline: '5 minutes ago',
    achievements: ["call-of-duty:The Pale Horse Arrives", "call-of-duty:Show Off", "call-of-duty:Return of the King", "rainbow-six-siege:Full Auto", "rainbow-six-siege:Greaser", "rainbow-six-siege:Fortress", "battlefield-6:Lance Corporal Matkovic", "battlefield-6:Road Rash", "doom-eternal:Crystal Craving", "doom-eternal:This One's my Favorite", "doom-eternal:King of the Crystals", "elden-ring:God-Slaying Armament", "elden-ring:Legendary Talismans", "apex-legends:Jumpmaster", "apex-legends:Kill Leader", "apex-legends:Apex Recon"],
    challenges: ['Play 20 ranked matches'],
    ratings: [5, 5, 4, 5],
    friends: ['noa'],
  }),
  user('noa', 'NoaPlays', '🐼', {
    description: 'Weekend player, support enjoyer.',
    platforms: ['PC', 'Switch'],
    languages: ['Hebrew'],
    hours: ['Weekends'],
    games: [game('Valorant', 2), game('League of Legends', 3), game('Minecraft', 2), game("Baldur's Gate 3", 4), game("Hogwarts Legacy", 1), game("Overwatch 2", 2), game("Assassin's Creed Valhalla", 3), game("Diablo IV", 4)],
    recentGame: 'League of Legends',
    lastOnline: '2 hours ago',
    achievements: ["baldurs-gate-3:Descent From Avernus", "baldurs-gate-3:Dig for Victory", "baldurs-gate-3:Shove Off", "hogwarts-legacy:Followed the Butterflies", "hogwarts-legacy:Raising Expectations", "overwatch-2:Shutout", "overwatch-2:Level 10", "overwatch-2:Level 25", "assassins-creed-valhalla:Builder", "assassins-creed-valhalla:Everyday Life", "assassins-creed-valhalla:Silent Viking", "diablo-iv:Turned", "diablo-iv:Dedicated Protector", "minecraft:Taking Inventory", "minecraft:Getting Wood", "minecraft:Benchmaking"],
    challenges: ['Master a new champion'],
    ratings: [4, 5, 4],
    friends: [ME, 'shadow', 'maya'],
  }),
  user('itay', 'Itay_GG', '🐺', {
    description: 'Night owl. CS2 and Apex.',
    platforms: ['PC'],
    languages: ['Hebrew', 'English'],
    hours: ['Nights'],
    games: [game('CS2', 4), game('Apex Legends', 3), game("The Division 2", 1), game("Call of Duty", 2), game("Sekiro", 3), game("Armored Core VI", 4), game("Cyberpunk 2077", 1)],
    recentGame: 'CS2',
    lastOnline: 'Yesterday',
    achievements: ["the-division-2:Getting the Word Out", "the-division-2:Group Therapy", "call-of-duty:The Pale Horse Arrives", "call-of-duty:Show Off", "call-of-duty:Return of the King", "sekiro:Revered Blade", "sekiro:Memorial Mob", "sekiro:All Prosthetic Tools", "armored-core-vi:Software Engineer", "cyberpunk-2077:Stanislavski's Method", "cyberpunk-2077:Christmas Tree Attack", "cyberpunk-2077:The World", "apex-legends:Jumpmaster", "apex-legends:Kill Leader", "apex-legends:Fully Kitted", "apex-legends:Team Player"],
    challenges: ['Top 500 in Apex'],
    ratings: [4, 3, 4],
    friends: [ME],
  }),
  user('maya', 'MayaQ', '🦉', {
    description: 'Console player, here for fun games.',
    platforms: ['PlayStation', 'PC'],
    languages: ['English', 'Russian'],
    hours: ['Evenings'],
    games: [game('Valorant', 1), game('EA FC', 3), game('Rocket League', 2), game("God of War", 2), game("Marvel's Spider-Man", 3), game("Horizon Zero Dawn", 4), game("Resident Evil 4", 1), game("Hogwarts Legacy", 2)],
    recentGame: 'EA FC',
    lastOnline: '3 days ago',
    achievements: ["god-of-war:Nice Moves", "god-of-war:The Best Moves", "god-of-war:Iðunn’s Orchard", "marvels-spider-man:Spider-Sensible", "marvels-spider-man:And Stay Down!", "marvels-spider-man:Arachnophobia", "horizon-zero-dawn:Reached level 10", "horizon-zero-dawn:Reached level 25", "resident-evil-4:My Preferred Piece", "resident-evil-4:Amateur Shooter", "resident-evil-4:Promising Agent", "hogwarts-legacy:A Talent for Spending", "hogwarts-legacy:Challenge Accepted", "hogwarts-legacy:The Root of the Problem", "valorant:Who's next?", "valorant:I'm built different.", "ea-fc:Power Shot", "ea-fc:European Legend", "rocket-league:First-Timer"],
    ratings: [4, 4],
    friends: ['noa'],
  }),
  user('dan', 'DragonDan', '🐉', {
    description: 'Builder and redstone engineer.',
    platforms: ['PC', 'Mobile'],
    languages: ['Hebrew'],
    hours: ['Afternoons', 'Weekends'],
    games: [game('Minecraft', 4), game('Rocket League', 3), game("Starfield", 3), game("Fallout 76", 4), game("Monster Hunter: World", 1), game("Watch Dogs 2", 2), game("Diablo IV", 3)],
    recentGame: 'Minecraft',
    lastOnline: '1 hour ago',
    achievements: ["starfield:For All, Into the Starfield", "starfield:Traveler", "starfield:Stellar Cartography", "fallout-76:Junker Funk", "fallout-76:A Fighting Chance", "monster-hunter-world:The Bigger They Are...", "monster-hunter-world:Giant Crown", "monster-hunter-world:An Inquisitive Mind", "watch-dogs-2:Who Am I", "watch-dogs-2:Menace", "watch-dogs-2:App'ing Around", "diablo-iv:Turned", "diablo-iv:Dedicated Protector", "minecraft:Monster Hunter", "minecraft:Time to Mine!", "rocket-league:Tinkerer"],
    challenges: ['Finish the mega castle'],
    ratings: [5, 5],
  }),
  user('lior', 'SkyLior', '🦅', {
    description: 'Flex player, happy to fill any role.',
    platforms: ['Xbox', 'PC'],
    languages: ['Hebrew', 'English'],
    hours: ['Evenings', 'Weekends'],
    games: [game('Valorant', 3), game('Rocket League', 3), game('CS2', 2), game("Halo: The Master Chief Collection", 4), game("Halo Infinite", 1), game("Far Cry 6", 2), game("Forza Horizon 5", 3), game("Assassin's Creed Odyssey", 4)],
    recentGame: 'Rocket League',
    lastOnline: 'Online now',
    achievements: ["halo-the-master-chief-collection:I'm Sorry, Dave", "halo-the-master-chief-collection:The One Percent", "halo-infinite:We Have a Job For You", "halo-infinite:Passion for Fashion", "halo-infinite:Reporting for Duty", "far-cry-6:Yo Soy Dani Rojas", "far-cry-6:Not So Special", "far-cry-6:Ninjerilla", "forza-horizon-5:Race into Action", "forza-horizon-5:Mi Casa", "assassins-creed-odyssey:I am Legend", "assassins-creed-odyssey:You Work for Me Now", "assassins-creed-odyssey:Aphrodite's Embrace", "valorant:Who's next?", "valorant:Right between the eyes.", "rocket-league:Clean Sheet", "rocket-league:Turbocharger", "rocket-league:Winner"],
    ratings: [5, 4],
  }),
  user('pixel', 'PixelMage', '🧙', {
    description: 'Casual games after work.',
    platforms: ['Switch', 'Mobile', 'PC'],
    languages: ['Arabic', 'English'],
    hours: ['Mornings'],
    games: [game('Minecraft', 2), game('EA FC', 1), game("Indiana Jones and the Great Circle", 1), game("Star Wars Jedi: Survivor", 2), game("Red Dead Redemption 2", 3), game("Overwatch 2", 4)],
    recentGame: 'Minecraft',
    lastOnline: '1 week ago',
    achievements: ["indiana-jones-and-the-great-circle:Field Survey", "indiana-jones-and-the-great-circle:Shutterbug", "indiana-jones-and-the-great-circle:A Little Tumble", "star-wars-jedi-survivor:They Never Saw It Coming", "star-wars-jedi-survivor:Now, This Isn't Podracing", "star-wars-jedi-survivor:Greezy Money", "red-dead-redemption-2:Locked and Loaded", "red-dead-redemption-2:Extreme Personality", "overwatch-2:Shutout", "overwatch-2:Level 10", "overwatch-2:Level 25", "minecraft:Getting Wood", "ea-fc:Authenticity"],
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
