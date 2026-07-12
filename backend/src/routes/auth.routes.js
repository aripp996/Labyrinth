import express from 'express';
import { register, login, logout, refresh } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.post('/refresh', refresh);

// Protected endpoint to verify middleware effectiveness
router.get('/me', authenticate, (req, res) => {
    res.json({ message: 'Authorization validated', user: req.user });
});

export default router;
