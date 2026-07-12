import prisma from '../config/db.js';

export const ProgressService = {
    async getProgress(userId) {
        return prisma.progress.findUnique({
            where: { userId }
        });
    },

    async upsertProgress(userId, updateData) {
        // Upsert to handle creation or modification transparently 
        return prisma.progress.upsert({
            where: { userId },
            update: updateData,
            create: {
                userId,
                ...updateData
            }
        });
    }
};
