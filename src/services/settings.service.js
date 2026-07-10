/* ========================================================================= */
/* SERVICES / SETTINGS.SERVICE.JS                                            */
/* Abstraction Layer untuk Settings/Preferences.                             */
/* ========================================================================= */
import {
    getPreferences,
    setPref,
    StorageKeys
} from '../storage/storage.js';

export const SettingsService = {
    /**
     * @returns {Promise<Object>}
     */
    async getSettings() {
        return getPreferences();
    },

    /**
     * @param {string} key 
     * @param {any} value 
     * @returns {Promise<void>}
     */
    async saveSetting(key, value) {
        setPref(key, value);
    },

    /**
     * Save multiple settings at once
     * @param {Object} settingsObj 
     * @returns {Promise<void>}
     */
    async saveSettings(settingsObj) {
        for (const [key, val] of Object.entries(settingsObj)) {
            setPref(key, val);
        }
    },

    KEYS: StorageKeys
};
