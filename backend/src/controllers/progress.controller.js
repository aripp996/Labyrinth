import { ProgressService } from '../services/progress.service.js';

export const getProgress = async (req, res, next) => {
    try {
        const progress = await ProgressService.getProgress(req.user.id);
        if (!progress) return res.status(404).json({ message: 'Progress not found' });
        res.json({ progress });
    } catch (error) {
        next(error);
    }
};

export const updateProgress = async (req, res, next) => {
    try {
        const progress = await ProgressService.upsertProgress(req.user.id, req.body);
        res.json({ message: 'Progress updated', progress });
    } catch (error) {
        next(error);
    }
};
