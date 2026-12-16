import { groups } from '../data/groups.js';
import { players } from '../data/players.js';
import { validateGroup } from '../validation.js';

const findGroup = (id) => groups.find((g) => g.id === Number(id));
const playerExists = (id) => players.some((p) => p.id === id);

// Only the fields a client may set
const pickDetails = ({ name, description, icon, gameId, platform }) =>
    ({ name: name.trim(), description: description.trim(), icon, gameId, platform });

// GET /api/groups?gameId=1&platform=PC&search=night
export const getAllGroups = (req, res) => {
    const { gameId, platform, search } = req.query;
    let result = groups;
    if (gameId) result = result.filter((g) => g.gameId === Number(gameId));
    if (platform) result = result.filter((g) => g.platform === platform);
    if (search) {
        const text = String(search).toLowerCase();
        result = result.filter((g) => `${g.name} ${g.description}`.toLowerCase().includes(text));
    }
    res.json(result);
};

export const getGroupById = (req, res) => {
    const group = findGroup(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });
    res.json(group);
};

export const createGroup = (req, res) => {
    const errors = validateGroup(req.body);
    if (errors.length > 0) return res.status(400).json({ errors });
    const { leaderId } = req.body;
    if (!playerExists(leaderId)) return res.status(400).json({ errors: ['leaderId must be an existing player'] });

    const newGroup = {
        id: Date.now(), ...pickDetails(req.body),
        leaderId, members: [leaderId], requests: [], messages: [],
    };
    groups.push(newGroup);
    res.status(201).json(newGroup);
};

export const updateGroup = (req, res) => {
    const group = findGroup(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });
    const errors = validateGroup(req.body);
    if (errors.length > 0) return res.status(400).json({ errors });

    Object.assign(group, pickDetails(req.body));
    res.json(group);
};

export const deleteGroup = (req, res) => {
    const index = groups.findIndex((g) => g.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Group not found' });
    groups.splice(index, 1);
    res.status(204).end();
};

// POST /api/groups/:id/join-requests  { playerId }
export const requestToJoin = (req, res) => {
    const group = findGroup(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });

    const { playerId } = req.body ?? {};
    if (!playerExists(playerId)) return res.status(400).json({ error: 'playerId must be an existing player' });
    if (group.members.includes(playerId)) return res.status(400).json({ error: 'Already a member' });
    if (group.requests.includes(playerId)) return res.status(400).json({ error: 'Request already sent' });

    group.requests.push(playerId);
    res.status(201).json(group);
};

export const declineRequest = (req, res) => {
    const group = findGroup(req.params.id);
    const playerId = Number(req.params.playerId);
    if (!group || !group.requests.includes(playerId)) {
        return res.status(404).json({ error: 'Join request not found' });
    }
    group.requests = group.requests.filter((r) => r !== playerId);
    res.status(204).end();
};

// POST /api/groups/:id/members  { playerId } - accepts a join request
export const addMember = (req, res) => {
    const group = findGroup(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });

    const { playerId } = req.body ?? {};
    if (!group.requests.includes(playerId)) {
        return res.status(400).json({ error: 'This player did not ask to join' });
    }
    group.requests = group.requests.filter((r) => r !== playerId);
    group.members.push(playerId);
    res.status(201).json(group);
};

export const removeMember = (req, res) => {
    const group = findGroup(req.params.id);
    const playerId = Number(req.params.playerId);
    if (!group || !group.members.includes(playerId)) {
        return res.status(404).json({ error: 'Member not found' });
    }
    if (playerId === group.leaderId) return res.status(400).json({ error: 'The manager cannot be removed' });

    group.members = group.members.filter((m) => m !== playerId);
    res.status(204).end();
};

export const getMessages = (req, res) => {
    const group = findGroup(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });
    res.json(group.messages);
};

// POST /api/groups/:id/messages  { playerId, text } - members only
export const createMessage = (req, res) => {
    const group = findGroup(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });

    const { playerId, text } = req.body ?? {};
    if (!group.members.includes(playerId)) return res.status(403).json({ error: 'Only members can write' });
    if (typeof text !== 'string' || !text.trim()) return res.status(400).json({ error: 'text is required' });

    const message = { id: Date.now(), playerId, text: text.trim() };
    group.messages.push(message);
    res.status(201).json(message);
};
