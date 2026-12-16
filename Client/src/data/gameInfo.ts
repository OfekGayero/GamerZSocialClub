// Real store art and achievement names, linked from the official pages (checked December 2026).
// Art: Microsoft Store, and Steam for CS2. Achievements: Steam community pages, minecraft.wiki for Minecraft.
// The images belong to their publishers and are not copied into the project.
// Gamerscore: trueachievements.com. Trophy tiers: truetrophies.com. Totals are of the full list,
// which is longer than the selection here for some games.
// An empty achievements list means no list was available for that game.
import { AAA_GAMES } from './aaaGames.ts';
import type { GameInfo, RawGameInfo } from '../types.ts';

const MS = 'https://store-images.s-microsoft.com/image/';
const STEAM = 'https://shared.fastly.steamstatic.com/';

const RAW_GAMES: Record<string, RawGameInfo> = {
  ...AAA_GAMES,
  "Valorant": {
    id: "valorant",
    publisher: "Riot Games",
    cover: `${MS}apps.43432.13898029070941789.b9070612-bb75-4081-8f05-4acaf8e47425.19aed1bf-e497-497c-8140-1e0c100cba49?w=400`,
    hero: `${MS}apps.1314.13898029070941789.b9070612-bb75-4081-8f05-4acaf8e47425.ab63f426-7ad3-49f1-9eb8-f77b215a3e8e?w=1200`,
    source: "Microsoft Store",
    totals: { xbox: { count: 16, gamerscore: 1000 }, psn: { count: 16, bronze: 3, silver: 7, gold: 6, platinum: 0 } },
    achievements: [
      { name: "Who's next?", description: 'Get 1 Kill', icon: '', xbox: 10, psn: 'bronze' },
      { name: "And that's how it gets done!", description: 'Win 1 Game', icon: '', xbox: 10, psn: 'bronze' },
      { name: 'Right between the eyes.', description: 'Get 300 Headshots', icon: '', xbox: 60, psn: 'silver' },
      { name: "They're super dead!", description: 'Get 1000 Headshots', icon: '', xbox: 100, psn: 'gold' },
      { name: "That's going to leave a scar.", description: 'Deal 250000 Damage', icon: '', xbox: 60, psn: 'silver' },
      { name: 'Looks like I got a little carried away.', description: 'Deal 500000 Damage', icon: '', xbox: 100, psn: 'gold' },
      { name: 'Time for a field test.', description: 'Use your Abilities 2000 times', icon: '', xbox: 60, psn: 'silver' },
      { name: 'Take control.', description: 'Use your Abilities 4000 times', icon: '', xbox: 100, psn: 'gold' },
      { name: 'Here comes the party!', description: 'Use your Ultimate 125 times', icon: '', xbox: 60, psn: 'silver' },
      { name: "You want to play? Let's play.", description: 'Use your Ultimate 300 times', icon: '', xbox: 100, psn: 'gold' },
      { name: 'Must I do everything?', description: 'Get an Ace', icon: '', xbox: 100, psn: 'gold' },
      { name: 'Five in, five out.', description: 'Get a Flawless', icon: '', xbox: 100, psn: 'gold' },
      { name: 'Beep beep beep, enough of that.', description: 'Successfully defuse a Spike with less than a second remaining', icon: '', xbox: 40, psn: 'silver' },
      { name: "I'm built different.", description: 'Earn a Clutch', icon: '', xbox: 40, psn: 'silver' },
      { name: 'I know exactly where you are.', description: 'Get 10 Wallbang Kills', icon: '', xbox: 10, psn: 'bronze' },
      { name: "Next time we'll use wooden sticks!", description: 'Get a Thrifty', icon: '', xbox: 50, psn: 'silver' },
    ],
  },
  "CS2": {
    id: "cs2",
    publisher: "Valve",
    cover: `${STEAM}store_item_assets/steam/apps/730/library_600x900.jpg`,
    hero: `${STEAM}store_item_assets/steam/apps/730/library_hero.jpg`,
    source: "Steam",
    totals: {},
    achievements: [],
  },
  "League of Legends": {
    id: "league-of-legends",
    publisher: "Riot Games",
    cover: `${MS}apps.18996.14127010465288187.f9de4a96-0ee4-4da3-bf66-d4132b38c599.caf661a7-e0b3-492d-b91b-63627e47283e?w=400`,
    hero: `${MS}apps.36727.14127010465288187.f9de4a96-0ee4-4da3-bf66-d4132b38c599.3a295a7f-8111-4af1-a656-6e38b7195edc?w=1200`,
    source: "Microsoft Store",
    totals: {},
    achievements: [],
  },
  "Apex Legends": {
    id: "apex-legends",
    publisher: "Electronic Arts",
    cover: `${MS}apps.17255.71371076658790719.4cfe814e-e6c9-411d-9572-4cef7851d6d4.298c6f14-8b6b-4173-92f3-0b826a24a74f?w=400`,
    hero: `${MS}apps.59776.71371076658790719.4cfe814e-e6c9-411d-9572-4cef7851d6d4.a3cfede9-6f44-46f1-9c66-a5f16871f36f?w=1200`,
    source: "Microsoft Store",
    totals: { xbox: { count: 12, gamerscore: 1000 }, psn: { count: 12, bronze: 9, silver: 2, gold: 1, platinum: 0 }, steam: { count: 12 } },
    achievements: [
      { name: "Jumpmaster", description: "Be the Jumpmaster 5 times", icon: `${STEAM}community_assets/images/apps/1172470/24ec0c5a80c45936e8f9bc24323620f3b85c652e.jpg`, xbox: 75, psn: 'bronze', steam: 46.7 },
      { name: "Fully Kitted", description: "Equip a fully kitted weapon", icon: `${STEAM}community_assets/images/apps/1172470/5231c24d2c93614bac309e65f71bfc6646d6aa11.jpg`, xbox: 75, psn: 'bronze', steam: 42.3 },
      { name: "Kill Leader", description: "Become the Kill Leader", icon: `${STEAM}community_assets/images/apps/1172470/8b78c3214a906a8f0f1189688af2f0713ed97d6e.jpg`, xbox: 75, psn: 'bronze', steam: 41.5 },
      { name: "Team Player", description: "Respawn a teammate", icon: `${STEAM}community_assets/images/apps/1172470/1d13d67691b11678a9006323a240d4b393c98a44.jpg`, xbox: 75, psn: 'bronze', steam: 40 },
      { name: "Apex Recon", description: "Win a game as a recon character", icon: `${STEAM}community_assets/images/apps/1172470/e3815b001bf3cf12ca54949d0957929df0a17791.jpg`, xbox: 75, psn: 'bronze', steam: 32.1 },
      { name: "Apex Assault", description: "Win a game as an assault character", icon: `${STEAM}community_assets/images/apps/1172470/a8a376133726bfabfd49ea1bbd865519fbeb8914.jpg`, xbox: 75, psn: 'bronze', steam: 31.4 },
      { name: "Decked Out", description: "Equip any 2 legendary equipment items at the same time", icon: `${STEAM}community_assets/images/apps/1172470/7af27258469b7c3e435b53c0e649f30b2c446860.jpg`, xbox: 75, psn: 'bronze', steam: 29 },
      { name: "Apex Support", description: "Win a game as a support character", icon: `${STEAM}community_assets/images/apps/1172470/44e05e3da4270f878b613d5a140629216da1754c.jpg`, xbox: 75, psn: 'bronze', steam: 27.9 },
      { name: "The Player", description: "Reach player level 50", icon: `${STEAM}community_assets/images/apps/1172470/aa734b63cd00998c0f8316bc3819f65a0d896fd5.jpg`, xbox: 100, psn: 'silver', steam: 23.9 },
      { name: "Apex Controller", description: "Win a game as a controller character", icon: `${STEAM}community_assets/images/apps/1172470/d2de6652bbef1f9cf191526a0b1f4b6b2cb6137e.jpg`, xbox: 75, psn: 'bronze', steam: 17.5 },
      { name: "Well-Rounded", description: "Deal 5,000 damage with 8 different Legends", icon: `${STEAM}community_assets/images/apps/1172470/26d2cb48419e87da5667845c964a4469e37fe1b4.jpg`, xbox: 100, psn: 'silver', steam: 16.7 },
      { name: "Apex Legend", description: "Win a game with 8 different Legends", icon: `${STEAM}community_assets/images/apps/1172470/d4233a94eaacd25d4a881cb7c9dc952dfe877605.jpg`, xbox: 125, psn: 'gold', steam: 15.1 },
    ],
  },
  "Rocket League": {
    id: "rocket-league",
    publisher: "Psyonix",
    cover: `${MS}apps.57917.65187692735347017.cfcf06d0-506a-450c-833b-93f1ec288265.b7e566c6-e6c9-473e-bb7b-4f00cbbd00bc?w=400`,
    hero: `${MS}apps.57696.65187692735347017.cfcf06d0-506a-450c-833b-93f1ec288265.385e3222-fe63-4716-9b31-9b6e0628f980?w=1200`,
    source: "Microsoft Store",
    totals: { xbox: { count: 77, gamerscore: 2200 }, psn: { count: 88, bronze: 51, silver: 24, gold: 12, platinum: 1 }, steam: { count: 88 } },
    achievements: [
      { name: "First-Timer", description: "Score your first Goal", icon: `${STEAM}community_assets/images/apps/252950/2731202a276a80c0335e26fa59976284389e4c1b.jpg`, xbox: 10, psn: 'bronze', steam: 90.6 },
      { name: "Tinkerer", description: "Customize one slot on a car", icon: `${STEAM}community_assets/images/apps/252950/4fddb18cd7af6f92db7c36b40a397cc162e19540.jpg`, xbox: 10, psn: 'bronze', steam: 89.4 },
      { name: "Pick-Me Up", description: "Collect 5 Items", icon: `${STEAM}community_assets/images/apps/252950/11b0f9528055fd4b87135f1826d75708106a0c39.jpg`, xbox: 10, psn: 'bronze', steam: 87.6 },
      { name: "Triple Threat", description: "Win a 3v3 game", icon: `${STEAM}community_assets/images/apps/252950/ed5c15d7dd07baa05cdac9748eabdfe9c9c3d2b1.jpg`, xbox: 10, psn: 'bronze', steam: 82.8 },
      { name: "Turbocharger", description: "Use your Rocket Boost for a total of 5 minutes", icon: `${STEAM}community_assets/images/apps/252950/31ef959de31d71cfdae80cf6513d8f8ecc4c32d2.jpg`, xbox: 15, psn: 'silver', steam: 80.5 },
      { name: "Car Collector", description: "Collect 5 cars", icon: `${STEAM}community_assets/images/apps/252950/5934ebebd4dd1a6b03a7de427c6c72ff340841fa.jpg`, psn: 'silver', steam: 79.3 },
      { name: "Clean Sheet", description: "Win a game without giving up a single Goal", icon: `${STEAM}community_assets/images/apps/252950/5a7d32949cc6c88666ff5c1ba8677d77c6725b0a.jpg`, xbox: 15, psn: 'bronze', steam: 78.5 },
      { name: "Winner", description: "Win a total of 5 games across any mode", icon: '', xbox: 15, psn: 'bronze', steam: 78.4 },
    ],
  },
  "Minecraft": {
    id: "minecraft",
    publisher: "Mojang / Xbox Game Studios",
    cover: `${MS}apps.53095.13850085746326678.06e2dc5c-7997-46e9-a8e6-0e48b57cb13b.419e3c9d-9dd3-4a28-a9f3-a12350215871?w=400`,
    hero: `${MS}apps.58378.13850085746326678.826cc014-d610-46af-bdb3-c5c96be4d22c.64287a91-c69e-4723-bb61-03fecd348c2a?w=1200`,
    source: "Microsoft Store",
    totals: { xbox: { count: 134, gamerscore: 2990 }, psn: { count: 137, bronze: 86, silver: 36, gold: 14, platinum: 1 } },
    pcSystem: 'xbox', // Minecraft on Windows uses Xbox achievements
    achievements: [
      { name: "Taking Inventory", description: "Open your inventory.", icon: "", xbox: 10, psn: 'bronze' },
      { name: "Getting Wood", description: "Punch a tree until a block of wood pops out.", icon: "", xbox: 10, psn: 'bronze' },
      { name: "Benchmaking", description: "Craft a Crafting Table with four blocks of wooden planks.", icon: "", xbox: 10, psn: 'bronze' },
      { name: "Time to Mine!", description: "Use planks and sticks to make a pickaxe.", icon: "", xbox: 10, psn: 'bronze' },
      { name: "Time to Strike!", description: "Use planks and sticks to make a sword.", icon: "", xbox: 10, psn: 'bronze' },
      { name: "Monster Hunter", description: "Attack and destroy a monster.", icon: "", xbox: 15, psn: 'bronze' },
    ],
  },
  "EA FC": {
    id: "ea-fc",
    publisher: "Electronic Arts",
    cover: `${MS}apps.10782.13665948255535452.c62f2600-0a85-4be2-b5a3-4453b231bb70.31935413-8ff9-41fa-a5e8-b8a6eb8775c9?w=400`,
    hero: `${MS}apps.35717.13665948255535452.c62f2600-0a85-4be2-b5a3-4453b231bb70.41230812-1aae-45c0-8607-7f02130cd0dd?w=1200`,
    source: "Microsoft Store",
    totals: { xbox: { count: 43, gamerscore: 1000 }, psn: { count: 44, bronze: 28, silver: 12, gold: 3, platinum: 1 }, steam: { count: 43 } },
    achievements: [
      { name: "Authenticity", description: "Play a match with the Authentic Gameplay Type selected in Kick Off, Tournaments or in Career Mode", icon: `${STEAM}community_assets/images/apps/3405690/037d1b770e642d2e48cfe5eb49a10ea73d5fea87.jpg`, xbox: 15, psn: 'bronze', steam: 60.3 },
      { name: "Power Shot", description: "Score a goal using the Power Shot mechanic", icon: `${STEAM}community_assets/images/apps/3405690/52a8ca61ba35e1ef84c3f22a7856f0798ff3903a.jpg`, xbox: 15, psn: 'bronze', steam: 35.1 },
      { name: "PlayStyles+", description: "Score a goal with an active PlayStyle+", icon: `${STEAM}community_assets/images/apps/3405690/d34b362aaa6ffc640274efe76e9d45c8965feed5.jpg`, xbox: 30, psn: 'silver', steam: 33.5 },
      { name: "Intuition and Execution", description: "Win a penalty shoot-out without missing", icon: '', xbox: 15, psn: 'bronze', steam: 22.3 },
      { name: "European Legend", description: "Win the UEFA Champions League Final", icon: '', xbox: 50, psn: 'gold', steam: 21.3 },
      { name: "Event Explorer", description: "Play in an Event in Football Ultimate Team", icon: `${STEAM}community_assets/images/apps/3405690/beb88f9eaf6f41226b223384661582e2982d16b6.jpg`, xbox: 15, psn: 'bronze', steam: 28 },
    ],
  },
};

// A few games repeat a name inside their own list, the second one gets a number
const withIds = (game: RawGameInfo): GameInfo => ({
  ...game,
  achievements: game.achievements.map((a, index) => {
    const repeated = game.achievements.findIndex((b) => b.name === a.name) !== index;
    return { ...a, id: `${game.id}:${a.name}${repeated ? `#${index}` : ''}` };
  }),
});

export const GAME_INFO: Record<string, GameInfo> = Object.fromEntries(
  Object.entries(RAW_GAMES).map(([name, game]) => [name, withIds(game)]),
);
