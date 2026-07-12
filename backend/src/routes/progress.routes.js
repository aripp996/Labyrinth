import { Router } from 'express';
import { getProgress, updateProgress } from '../controllers/progress.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

// Ensure all progress routes are strictly protected by active user sessions
router.use(authenticate);

router.get('/', getProgress);
router.put('/', updateProgress);

export default router;
