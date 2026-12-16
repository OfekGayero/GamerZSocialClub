import { friendRequests } from '../data/friendRequests.js';
import { players } from '../data/players.js';

const findPlayer = (id) => players.find((p) => p.id === id);

// GET /api/friend-requests?toId=1 - the pending requests a player received
export const getFriendRequests = (req, res) => {
    const { toId } = req.query;
    const pending = friendRequests.filter((r) => r.status === 'pending');
    res.json(toId ? pending.filter((r) => r.toId === Number(toId)) : pending);
};

// POST /api/friend-requests  { fromId, toId }
export const createFriendRequest = (req, res) => {
    const { fromId, toId } = req.body ?? {};
    const sender = findPlayer(fromId);
    if (!sender || !findPlayer(toId) || fromId === toId) {
        return res.status(400).json({ error: 'fromId and toId must be two existing players' });
    }
    if (sender.friends.includes(toId)) return res.status(400).json({ error: 'Already friends' });

    const isPending = friendRequests.some((r) =>
        r.status === 'pending' &&
        ((r.fromId === fromId && r.toId === toId) || (r.fromId === toId && r.toId === fromId)));
    if (isPending) return res.status(400).json({ error: 'A request is already waiting' });

    const newRequest = { id: Date.now(), fromId, toId, status: 'pending' };
    friendRequests.push(newRequest);
    res.status(201).json(newRequest);
};

// PATCH /api/friend-requests/:id  { status: 'accepted' | 'rejected' }
export const answerFriendRequest = (req, res) => {
    const request = friendRequests.find((r) => r.id === Number(req.params.id));
    if (!request) return res.status(404).json({ error: 'Friend request not found' });
    if (request.status !== 'pending') return res.status(400).json({ error: 'Already answered' });

    const { status } = req.body ?? {};
    if (status !== 'accepted' && status !== 'rejected') {
        return res.status(400).json({ error: 'status must be accepted or rejected' });
    }

    request.status = status;
    if (status === 'accepted') {
        findPlayer(request.fromId).friends.push(request.toId);
        findPlayer(request.toId).friends.push(request.fromId);
    }
    res.json(request);
};
