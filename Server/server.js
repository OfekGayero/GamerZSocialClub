// GamerZ Social Club API
// Run: npm run dev   ->   http://localhost:3000/api/players
import express from 'express';
import playersRouter from './routes/players.js';
import gamesRouter from './routes/games.js';
import groupsRouter from './routes/groups.js';
import friendRequestsRouter from './routes/friendRequests.js';

const app = express();
const PORT = 3000;

// Logger - prints every request
app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

// Parse a JSON body into req.body
app.use(express.json());

app.use('/api/players', playersRouter);
app.use('/api/games', gamesRouter);
app.use('/api/groups', groupsRouter);
app.use('/api/friend-requests', friendRequestsRouter);

// 404 for unknown routes - after all the routes
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Error middleware - LAST, FOUR parameters
app.use((err, req, res, next) => {
    console.error(err);
    // express.json() sets status 400 for broken JSON
    const status = err.status || 500;
    res.status(status).json({ error: status === 500 ? 'Internal server error' : err.message });
});

app.listen(PORT, () => {
    console.log(`GamerZ API running on http://localhost:${PORT}`);
});
