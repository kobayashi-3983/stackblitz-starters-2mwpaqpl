// server/routes/kanban.ts
import { Router } from 'express';
import * as ctrl from '../controllers/kanbanController';

const router = Router();

router.get('/', ctrl.listCards);
router.post('/', ctrl.addCard);
router.put('/:id', ctrl.putCard);
router.delete('/:id', ctrl.removeCard);

export default router;
