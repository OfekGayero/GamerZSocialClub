import { Router } from 'express';
import { getAllGames, createGame, updateGame, deleteGame } from '../controllers/gamesController.js';

const router = Router();

router.get('/', getAllGames);
router.post('/', createGame);
router.put('/:id', updateGame);
router.delete('/:id', deleteGame);

export default router;
