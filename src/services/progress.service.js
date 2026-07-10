/* ========================================================================= */
/* SERVICES / PROGRESS.SERVICE.JS                                            */
/* Abstraction Layer untuk Progres.                                          */
/* Di v3, modul ini akan melakukan fetch/save ke REST API per-user.          */
/* ========================================================================= */
import {
    getUnlockedLevel,
    setUnlockedLevel,
    getLastLevel,
    setLastLevel
} from '../storage/storage.js';

export const ProgressService = {
    /**
     * @returns {Promise<{unlockedLevel: number, lastLevel: number}>}
     */
    async getProgress() {
        return {
            unlockedLevel: getUnlockedLevel(),
            lastLevel: getLastLevel()
        };
    },

    /**
     * @param {{unlockedLevel?: number, lastLevel?: number}} progress 
     * @returns {Promise<void>}
     */
    async saveProgress(progress) {
        if (progress.unlockedLevel !== undefined) {
            setUnlockedLevel(progress.unlockedLevel);
        }
        if (progress.lastLevel !== undefined) {
            setLastLevel(progress.lastLevel);
        }
    },

    /**
     * @returns {Promise<void>}
     */
    async resetProgress() {
        setUnlockedLevel(0);
        setLastLevel(0);
    },

    /**
     * Membuka kunci level tertentu jika belum terbuka.
     * @param {number} levelIndex 
     * @returns {Promise<void>}
     */
    async unlockLevel(levelIndex) {
        const currentUnlocked = getUnlockedLevel();
        if (levelIndex > currentUnlocked) {
            setUnlockedLevel(levelIndex);
        }
    }
};
