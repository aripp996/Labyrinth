import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import prisma from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import settingsRoutes from './routes/settings.routes.js';
import progressRoutes from './routes/progress.routes.js';
import { requestLogger } from './middleware/logging.middleware.js';
import { errorHandler } from './middleware/error.middleware.js';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Enable JSON parsing
app.use(express.json());

// Global Logging Middleware
app.use(requestLogger);

// Main API Routes Mounts
app.use('/api/auth', authRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/progress', progressRoutes);

// Basic health route to verify db connection is working
app.get('/health', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({ status: 'ok', database: 'connected' });
    } catch (error) {
        res.status(500).json({ status: 'error', database: 'disconnected', error: error.message });
    }
});

// Global Error Handling Middleware (must be registered last)
app.use(errorHandler);

export default app;
