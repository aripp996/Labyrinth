/* ========================================================================= */
/* SERVICES / PROGRESS.SERVICE.JS                                            */
/* ========================================================================= */
import {
    getUnlockedLevel,
    setUnlockedLevel,
    getLastLevel,
    setLastLevel
} from '../storage/storage.js';
import { isBackendAvailable } from '../utils/api.js';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/api/progress`;

function getHeaders() {
    const token = localStorage.getItem('accessToken');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
}

export const ProgressService = {
    async getProgress() {
        try {
            if (!(await isBackendAvailable())) throw new Error('Offline mode');
            const res = await fetch(API_URL, { headers: getHeaders() });
            if (!res.ok) throw new Error('API fetch progress failed');
            const data = await res.json();

            // Sync cache
            setUnlockedLevel(data.unlockedLevel);
            setLastLevel(data.lastLevel);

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

    async saveProgress(progress) {
        try {
            if (!(await isBackendAvailable())) throw new Error('Offline mode');
            const res = await fetch(API_URL, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify(progress)
            });
            if (!res.ok) throw new Error('API put progress failed');
        } catch (error) {
            console.warn('API error, falling back to localStorage for progress PUT');
            if (progress.unlockedLevel !== undefined) setUnlockedLevel(progress.unlockedLevel);
            if (progress.lastLevel !== undefined) setLastLevel(progress.lastLevel);
        }
    },

    async resetProgress() {
        try {
            if (!(await isBackendAvailable())) throw new Error('Offline mode');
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

    async unlockLevel(levelIndex) {
        try {
            const currentProgress = await this.getProgress();
            if (levelIndex > currentProgress.unlockedLevel) {
                await this.saveProgress({ unlockedLevel: levelIndex });
            }
        } catch (error) {
            console.warn('API error, falling back to localStorage for progress UNLOCK');
            const currentUnlocked = getUnlockedLevel();
            if (levelIndex > currentUnlocked) setUnlockedLevel(levelIndex);
        }
    }
};
