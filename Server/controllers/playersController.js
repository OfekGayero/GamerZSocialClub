import { players } from '../data/players.js';
import { groups } from '../data/groups.js';
import { friendRequests } from '../data/friendRequests.js';
import { validatePlayer } from '../validation.js';
import { matchScore } from '../utils/matchScore.js';

const findPlayer = (id) => players.find((p) => p.id === Number(id));

// Only the fields a client may set. ratings and friends are changed by the server.
const pickProfile = ({ username, description, platforms, languages, hours, games }) =>
    ({ username: username.trim(), description, platforms, languages, hours, games });

const isUsernameTaken = (username, ownId) =>
    players.some((p) => p.id !== ownId && p.username.toLowerCase() === username.trim().toLowerCase());

// GET /api/players?gameId=1&platform=PC&language=Hebrew&search=noa
export const getAllPlayers = (req, res) => {
    const { gameId, platform, language, search } = req.query;
    let result = players;
    if (gameId) result = result.filter((p) => p.games.some((g) => g.gameId === Number(gameId)));
    if (platform) result = result.filter((p) => p.platforms.includes(platform));
    if (language) result = result.filter((p) => p.languages.includes(language));
    if (search) result = result.filter((p) => p.username.toLowerCase().includes(String(search).toLowerCase()));
    res.json(result);
};

export const getPlayerById = (req, res) => {
    const player = findPlayer(req.params.id);
    if (!player) return res.status(404).json({ error: 'Player not found' });
    res.json(player);
};

// GET /api/players/:id/recommendations - the 10 best matches
export const getRecommendations = (req, res) => {
    const me = findPlayer(req.params.id);
    if (!me) return res.status(404).json({ error: 'Player not found' });

    const result = players
        .filter((p) => p.id !== me.id && !me.friends.includes(p.id))
        .map((p) => ({ id: p.id, username: p.username, ...matchScore(me, p) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);
    res.json(result);
};

export const createPlayer = (req, res) => {
    const errors = validatePlayer(req.body);
    if (errors.length > 0) return res.status(400).json({ errors });
    if (isUsernameTaken(req.body.username)) {
        return res.status(400).json({ errors: ['username is already in use'] });
    }

    const newPlayer = { id: Date.now(), ...pickProfile(req.body), friends: [], ratings: [] };
    players.push(newPlayer);
    res.status(201).json(newPlayer);
};

export const updatePlayer = (req, res) => {
    const player = findPlayer(req.params.id);
    if (!player) return res.status(404).json({ error: 'Player not found' });
    const errors = validatePlayer(req.body);
    if (errors.length > 0) return res.status(400).json({ errors });
    if (isUsernameTaken(req.body.username, player.id)) {
        return res.status(400).json({ errors: ['username is already in use'] });
    }

    Object.assign(player, pickProfile(req.body));
    res.json(player);
};

export const deletePlayer = (req, res) => {
    const index = players.findIndex((p) => p.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Player not found' });

    const { id } = players[index];
    if (groups.some((g) => g.leaderId === id)) {
        return res.status(400).json({ error: 'Delete the groups this player manages first' });
    }

    // Remove every reference to the player
    players.splice(index, 1);
    players.forEach((p) => { p.friends = p.friends.filter((f) => f !== id); });
    groups.forEach((g) => {
        g.members = g.members.filter((m) => m !== id);
        g.requests = g.requests.filter((r) => r !== id);
    });
    for (let i = friendRequests.length - 1; i >= 0; i--) {
        if (friendRequests[i].fromId === id || friendRequests[i].toId === id) friendRequests.splice(i, 1);
    }
    res.status(204).end();
};

// POST /api/players/:id/ratings  { fromId, stars }
export const ratePlayer = (req, res) => {
    const player = findPlayer(req.params.id);
    if (!player) return res.status(404).json({ error: 'Player not found' });

    const { fromId, stars } = req.body ?? {};
    if (!findPlayer(fromId) || fromId === player.id) {
        return res.status(400).json({ error: 'fromId must be another existing player' });
    }
    if (![1, 2, 3, 4, 5].includes(stars)) {
        return res.status(400).json({ error: 'stars must be a whole number from 1 to 5' });
    }

    // One rating per player: a new rating replaces the old one
    player.ratings = [...player.ratings.filter((r) => r.fromId !== fromId), { fromId, stars }];
    res.status(201).json(player);
};
