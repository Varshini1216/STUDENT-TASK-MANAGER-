import { Router } from 'express';
import auth from '../middleware/auth.js';
import { list, create, update, remove } from '../controllers/assignmentController.js';

const router = Router();
router.use(auth);
router.route('/').get(list).post(create);
router.route('/:id').put(update).delete(remove);
export default router;
