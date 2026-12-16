import { games } from '../data/games.js';
import { players } from '../data/players.js';
import { groups } from '../data/groups.js';
import { validateGame } from '../validation.js';

const isNameTaken = (name, ownId) =>
    games.some((g) => g.id !== ownId && g.name.toLowerCase() === name.trim().toLowerCase());

export const getAllGames = (req, res) => {
    res.json(games);
};

export const createGame = (req, res) => {
    const errors = validateGame(req.body);
    if (errors.length > 0) return res.status(400).json({ errors });
    if (isNameTaken(req.body.name)) return res.status(400).json({ errors: ['game already exists'] });

    const newGame = { id: Date.now(), name: req.body.name.trim() };
    games.push(newGame);
    res.status(201).json(newGame);
};

export const updateGame = (req, res) => {
    const game = games.find((g) => g.id === Number(req.params.id));
    if (!game) return res.status(404).json({ error: 'Game not found' });
    const errors = validateGame(req.body);
    if (errors.length > 0) return res.status(400).json({ errors });
    if (isNameTaken(req.body.name, game.id)) return res.status(400).json({ errors: ['game already exists'] });

    game.name = req.body.name.trim();
    res.json(game);
};

export const deleteGame = (req, res) => {
    const index = games.findIndex((g) => g.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Game not found' });

    const { id } = games[index];
    const isInUse = players.some((p) => p.games.some((g) => g.gameId === id)) || groups.some((g) => g.gameId === id);
    if (isInUse) return res.status(400).json({ error: 'The game is used by players or groups' });

    games.splice(index, 1);
    res.status(204).end();
};
