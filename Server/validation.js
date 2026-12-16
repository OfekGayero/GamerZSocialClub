// The validation rules in ONE place. Every function returns an array of errors ([] = valid).
import { games } from './data/games.js';
import { PLATFORMS, LANGUAGES, HOURS } from './data/options.js';

const isObject = (body) => Boolean(body) && typeof body === 'object';
const isText = (value) => typeof value === 'string' && value.trim().length > 0;
const isListOf = (value, allowed) => Array.isArray(value) && value.every((item) => allowed.includes(item));
const gameExists = (gameId) => games.some((g) => g.id === gameId);

export const validatePlayer = (body) => {
    if (!isObject(body)) return ['Body must be a JSON object'];
    const errors = [];
    if (!isText(body.username) || body.username.trim().length < 2) {
        errors.push('username must have at least 2 characters');
    }
    if (typeof body.description !== 'string') errors.push('description must be a string');
    if (!isListOf(body.platforms, PLATFORMS)) errors.push(`platforms must be a list of: ${PLATFORMS.join(', ')}`);
    if (!isListOf(body.languages, LANGUAGES)) errors.push(`languages must be a list of: ${LANGUAGES.join(', ')}`);
    if (!isListOf(body.hours, HOURS)) errors.push(`hours must be a list of: ${HOURS.join(', ')}`);

    const areGamesValid = Array.isArray(body.games) &&
        body.games.every((g) => isObject(g) && gameExists(g.gameId) && [1, 2, 3, 4].includes(g.level));
    if (!areGamesValid) errors.push('games must be a list of { gameId, level 1-4 }');
    return errors;
};

export const validateGroup = (body) => {
    if (!isObject(body)) return ['Body must be a JSON object'];
    const errors = [];
    if (!isText(body.name)) errors.push('name is required');
    if (!isText(body.description)) errors.push('description is required');
    if (!isText(body.icon)) errors.push('icon is required');
    if (!gameExists(body.gameId)) errors.push('gameId must be an existing game');
    if (!PLATFORMS.includes(body.platform)) errors.push(`platform must be one of: ${PLATFORMS.join(', ')}`);
    return errors;
};

export const validateGame = (body) => {
    if (!isObject(body)) return ['Body must be a JSON object'];
    return isText(body.name) ? [] : ['name is required'];
};
