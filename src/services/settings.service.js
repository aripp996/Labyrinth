/* ========================================================================= */
/* SERVICES / SETTINGS.SERVICE.JS                                            */
/* ========================================================================= */
import {
    getPreferences,
    setPref,
    StorageKeys
} from '../storage/storage.js';
import { isBackendAvailable } from '../utils/api.js';

const API_URL = 'http://localhost:3000/api/settings';

function getHeaders() {
    const token = localStorage.getItem('accessToken');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
}

export const SettingsService = {
    async getSettings() {
        try {
            if (!(await isBackendAvailable())) throw new Error('Offline mode');
            const res = await fetch(API_URL, { headers: getHeaders() });
            if (!res.ok) throw new Error('API fetch failed');
            return await res.json();
        } catch (error) {
            console.warn('API error, falling back to localStorage for settings GET');
            return getPreferences();
        }
    },

    async saveSetting(key, value) {
        try {
            if (!(await isBackendAvailable())) throw new Error('Offline mode');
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

    async saveSettings(settingsObj) {
        try {
            if (!(await isBackendAvailable())) throw new Error('Offline mode');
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
