import { Router } from 'express';
import {
    getAllGroups,
    getGroupById,
    createGroup,
    updateGroup,
    deleteGroup,
    requestToJoin,
    declineRequest,
    addMember,
    removeMember,
    getMessages,
    createMessage,
} from '../controllers/groupsController.js';

const router = Router();

router.get('/', getAllGroups);
router.get('/:id', getGroupById);
router.post('/', createGroup);
router.put('/:id', updateGroup);
router.delete('/:id', deleteGroup);

router.post('/:id/join-requests', requestToJoin);
router.delete('/:id/join-requests/:playerId', declineRequest);
router.post('/:id/members', addMember);
router.delete('/:id/members/:playerId', removeMember);

router.get('/:id/messages', getMessages);
router.post('/:id/messages', createMessage);

export default router;
