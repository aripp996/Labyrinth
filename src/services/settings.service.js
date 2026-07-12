/* ========================================================================= */
/* SERVICES / SETTINGS.SERVICE.JS                                            */
/* ========================================================================= */
import {
    getPreferences,
    setPref,
    StorageKeys
} from '../storage/storage.js';
import { isBackendAvailable } from '../utils/api.js';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/api/settings`;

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
            if (!(await isBackendAvailable())) {
                console.warn('Offline mode: Using localStorage for settings GET');
                return getPreferences();
            }
            const res = await fetch(API_URL, { headers: getHeaders() });
            if (!res.ok) throw new Error('API fetch failed');
            return await res.json();
        } catch (error) {
            console.error('API error retrieving settings:', error);
            // Fallback only if strictly offline previously handled above.
            throw error;
        }
    },

    async saveSetting(key, value) {
        try {
            if (!(await isBackendAvailable())) {
                console.warn('Offline mode: Using localStorage for settings save');
                setPref(key, value);
                return;
            }
            let modelKey = key;
            if (key === StorageKeys.PREF_CHEAT_SHEET) modelKey = 'cheatSheet';
            if (key === StorageKeys.PREF_SOUND) modelKey = 'sound';
            if (key === StorageKeys.PREF_HINTS) modelKey = 'hints';

            const body = { [modelKey]: value };
            if (key === StorageKeys.PREF_SOUND) {
                body.music = value;
            }

            const res = await fetch(API_URL, {
                method: 'PATCH',
                headers: getHeaders(),
                body: JSON.stringify(body)
            });
            if (!res.ok) throw new Error('API save failed');
        } catch (error) {
            console.error('API error saving setting:', error);
        }
    },

    async saveSettings(settingsObj) {
        try {
            if (!(await isBackendAvailable())) {
                console.warn('Offline mode: Using localStorage for multi-settings save');
                for (const [key, val] of Object.entries(settingsObj)) {
                    setPref(key, val);
                }
                return;
            }
            const body = {};
            for (const [key, val] of Object.entries(settingsObj)) {
                let modelKey = key;
                if (key === StorageKeys.PREF_CHEAT_SHEET) modelKey = 'cheatSheet';
                if (key === StorageKeys.PREF_SOUND) modelKey = 'sound';
                if (key === StorageKeys.PREF_HINTS) modelKey = 'hints';
                body[modelKey] = val;
            }
            if (settingsObj[StorageKeys.PREF_SOUND] !== undefined) {
                body.music = settingsObj[StorageKeys.PREF_SOUND];
            }

            const res = await fetch(API_URL, {
                method: 'PATCH',
                headers: getHeaders(),
                body: JSON.stringify(body)
            });
            if (!res.ok) throw new Error('API save failed');
        } catch (error) {
            console.error('API error saving multi-settings:', error);
        }
    },

    KEYS: StorageKeys
};
