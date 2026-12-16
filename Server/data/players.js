export const players = [
    {
        id: 1, username: 'AmitTT', description: 'Looking for a calm team for ranked evenings.',
        platforms: ['PC'], languages: ['Hebrew', 'English'], hours: ['Evenings', 'Weekends'],
        games: [{ gameId: 1, level: 3 }, { gameId: 2, level: 2 }, { gameId: 5, level: 2 }],
        friends: [3], ratings: [{ fromId: 3, stars: 5 }],
    },
    {
        id: 2, username: 'ShadowFox', description: 'Duelist main. Mic always on.',
        platforms: ['PC'], languages: ['Hebrew', 'English'], hours: ['Evenings', 'Nights'],
        games: [{ gameId: 1, level: 3 }, { gameId: 2, level: 3 }, { gameId: 4, level: 2 }],
        friends: [3], ratings: [{ fromId: 3, stars: 5 }],
    },
    {
        id: 3, username: 'NoaPlays', description: 'Weekend player, support enjoyer.',
        platforms: ['PC', 'Switch'], languages: ['Hebrew'], hours: ['Weekends'],
        games: [{ gameId: 1, level: 2 }, { gameId: 3, level: 3 }, { gameId: 6, level: 2 }],
        friends: [1, 2], ratings: [{ fromId: 1, stars: 4 }],
    },
    {
        id: 4, username: 'MayaQ', description: 'Console player, here for fun games.',
        platforms: ['PlayStation'], languages: ['English', 'Russian'], hours: ['Evenings'],
        games: [{ gameId: 1, level: 1 }, { gameId: 7, level: 3 }],
        friends: [], ratings: [],
    },
];
