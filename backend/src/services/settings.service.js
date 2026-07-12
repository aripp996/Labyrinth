import prisma from '../config/db.js';

export const SettingsService = {
    async getSettings(userId) {
        return prisma.settings.findUnique({
            where: { userId }
        });
    },

    async updateSettings(userId, updateData) {
        // Filter out restricted fields for security
        const { id, userId: _, createdAt, updatedAt, ...validData } = updateData;

        return prisma.settings.update({
            where: { userId },
            data: validData
        });
    }
};
