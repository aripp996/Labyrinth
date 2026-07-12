/* ========================================================================= */
/* SERVICES / SETTINGS.SERVICE.JS                                            */
/* Abstraction Layer untuk Settings/Preferences.                             */
/* ========================================================================= */
import {
    getPreferences,
    setPref,
    StorageKeys
} from '../storage/storage.js';

const API_URL = 'http://localhost:3000/api/settings';

function getHeaders() {
    const token = localStorage.getItem('accessToken');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
}

export const SettingsService = {
    /**
     * @returns {Promise<Object>}
     */
    async getSettings() {
        try {
            const res = await fetch(API_URL, { headers: getHeaders() });
            if (!res.ok) throw new Error('API fetch failed');
            // Support V2 frontend by mapping V3 model keys back to V2 if necessary, but frontend reads straight off the object properties as is.
            return await res.json();
        } catch (error) {
            console.warn('API error, falling back to localStorage for settings GET');
            return getPreferences();
        }
    },

    /**
     * @param {string} key 
     * @param {any} value 
     * @returns {Promise<void>}
     */
    async saveSetting(key, value) {
        try {
            // Map legacy PREF_ keys used by UI to new V3 Prisma Schema keys
            let modelKey = key;
            if (key === StorageKeys.PREF_CHEAT_SHEET) modelKey = 'cheatSheet';
            if (key === StorageKeys.PREF_SOUND) modelKey = 'sound';
            if (key === StorageKeys.PREF_HINTS) modelKey = 'hints';

            const res = await fetch(API_URL, {
                method: 'PATCH',
                headers: getHeaders(),
                body: JSON.stringify({ [modelKey]: value })
            });
            if (!res.ok) throw new Error('API save failed');
        } catch (error) {
            console.warn('API error, falling back to localStorage for settings save', error);
            setPref(key, value);
        }
    },

    /**
     * Save multiple settings at once
     * @param {Object} settingsObj 
     * @returns {Promise<void>}
     */
    async saveSettings(settingsObj) {
        try {
            const body = {};
            for (const [key, val] of Object.entries(settingsObj)) {
                let modelKey = key;
                if (key === StorageKeys.PREF_CHEAT_SHEET) modelKey = 'cheatSheet';
                if (key === StorageKeys.PREF_SOUND) modelKey = 'sound';
                if (key === StorageKeys.PREF_HINTS) modelKey = 'hints';
                body[modelKey] = val;
            }

            const res = await fetch(API_URL, {
                method: 'PATCH',
                headers: getHeaders(),
                body: JSON.stringify(body)
            });
            if (!res.ok) throw new Error('API save failed');
        } catch (error) {
            console.warn('API error, falling back to localStorage for multi-settings save');
            for (const [key, val] of Object.entries(settingsObj)) {
                setPref(key, val);
            }
        }
    },

    KEYS: StorageKeys
};
