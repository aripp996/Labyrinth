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

const API_URL = 'http://localhost:3000/api/users/progress';

function getHeaders() {
    const token = localStorage.getItem('accessToken');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
}

export const ProgressService = {
    /**
     * @returns {Promise<{unlockedLevel: number, lastLevel: number}>}
     */
    async getProgress() {
        try {
            const res = await fetch(API_URL, { headers: getHeaders() });
            if (!res.ok) throw new Error('API fetch progress failed');
            const data = await res.json();
            return {
                unlockedLevel: data.unlockedLevel,
                lastLevel: data.lastLevel
            };
        } catch (error) {
            console.warn('API error, falling back to localStorage for progress GET');
            return {
                unlockedLevel: getUnlockedLevel(),
                lastLevel: getLastLevel()
            };
        }
    },

    /**
     * @param {{unlockedLevel?: number, lastLevel?: number}} progress 
     * @returns {Promise<void>}
     */
    async saveProgress(progress) {
        try {
            const res = await fetch(API_URL, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify(progress)
            });
            if (!res.ok) throw new Error('API put progress failed');
        } catch (error) {
            console.warn('API error, falling back to localStorage for progress PUT');
            if (progress.unlockedLevel !== undefined) {
                setUnlockedLevel(progress.unlockedLevel);
            }
            if (progress.lastLevel !== undefined) {
                setLastLevel(progress.lastLevel);
            }
        }
    },

    /**
     * @returns {Promise<void>}
     */
    async resetProgress() {
        try {
            const res = await fetch(API_URL, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify({ unlockedLevel: 0, lastLevel: 0 })
            });
            if (!res.ok) throw new Error('API reset progress failed');
        } catch (error) {
            console.warn('API error, falling back to localStorage for progress RESET');
            setUnlockedLevel(0);
            setLastLevel(0);
        }
    },

    /**
     * Membuka kunci level tertentu jika belum terbuka.
     * @param {number} levelIndex 
     * @returns {Promise<void>}
     */
    async unlockLevel(levelIndex) {
        try {
            const currentProgress = await this.getProgress();
            if (levelIndex > currentProgress.unlockedLevel) {
                await this.saveProgress({ unlockedLevel: levelIndex });
            }
        } catch (error) {
            console.warn('API error, falling back to localStorage for progress UNLOCK');
            const currentUnlocked = getUnlockedLevel();
            if (levelIndex > currentUnlocked) {
                setUnlockedLevel(levelIndex);
            }
        }
    }
};
