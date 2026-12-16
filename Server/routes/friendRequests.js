import { Router } from 'express';
import {
    getFriendRequests,
    createFriendRequest,
    answerFriendRequest,
} from '../controllers/friendRequestsController.js';

const router = Router();

router.get('/', getFriendRequests);
router.post('/', createFriendRequest);
router.patch('/:id', answerFriendRequest);

export default router;
