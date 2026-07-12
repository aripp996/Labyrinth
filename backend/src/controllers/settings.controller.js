import { SettingsService } from '../services/settings.service.js';

export const getSettings = async (req, res) => {
    try {
        const userId = req.user.id;
        const settings = await SettingsService.getSettings(userId);

        if (!settings) {
            return res.status(404).json({ message: 'Settings not found' });
        }

        res.json(settings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateSettings = async (req, res) => {
    try {
        const userId = req.user.id;

        // We accept partial updates via PATCH method payload
        const updatedSettings = await SettingsService.updateSettings(userId, req.body);

        res.json(updatedSettings);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
