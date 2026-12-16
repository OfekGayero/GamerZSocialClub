import { Router } from 'express';
import {
    getAllPlayers,
    getPlayerById,
    getRecommendations,
    createPlayer,
    updatePlayer,
    deletePlayer,
    ratePlayer,
} from '../controllers/playersController.js';

const router = Router();

router.get('/', getAllPlayers);
router.get('/:id', getPlayerById);
router.get('/:id/recommendations', getRecommendations);
router.post('/', createPlayer);
router.put('/:id', updatePlayer);
router.delete('/:id', deletePlayer);
router.post('/:id/ratings', ratePlayer);

export default router;
