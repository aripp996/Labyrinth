import express from 'express';
import { getSettings, updateSettings } from '../controllers/settings.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = express.Router();

// All settings routes are protected by JWT authentication
router.get('/', authenticate, getSettings);
router.patch('/', authenticate, updateSettings);

export default router;
