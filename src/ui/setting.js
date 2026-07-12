/* ========================================================================= */
/* UI / SETTING.JS                                                          */
/* Halaman Pengaturan: pemilihan bahasa koding yang dipakai di editor.      */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { SettingsService } from '../services/settings.service.js';
import { toggleCheatSheetVisibility } from './cheatsheet.js';
import { audioManager } from '../assets/audio/audio-manager.js';

/**
 * Toggle antara Menu Utama <-> Halaman Pengaturan.
 * @param {boolean} showSetting
 */
export async function toggleSettingPage(showSetting) {
    const menuPage = qs('menuPage');
    const settingPage = qs('settingPage');

    if (showSetting) {
        menuPage.classList.add('hidden');
        settingPage.classList.remove('hidden');
        await loadSettingsToUI();
    } else {
        settingPage.classList.add('hidden');
        menuPage.classList.remove('hidden');
    }
}

/**
 * Menerapkan nilai preference ke toggle switch HTML saat halaman dibuka
 */
async function loadSettingsToUI() {
    const prefs = await SettingsService.getSettings();
    if (qs('toggleCheatSheet')) qs('toggleCheatSheet').checked = !!prefs.cheatSheet;

    if (qs('toggleSound')) {
        const isSound = !!prefs.sound;
        qs('toggleSound').checked = isSound;
        audioManager.setSoundEnabled(isSound);
        audioManager.setMusicEnabled(isSound);
    }

    if (qs('toggleHints')) qs('toggleHints').checked = !!prefs.hints;

    // Ensure visibility persists correctly after backend extraction
    toggleCheatSheetVisibility(!!prefs.cheatSheet);
}

/**
 * Inisialisasi event listener untuk setiap toggle switch
 */
export function initSettingsUI() {
    const attachToggle = (id, key) => {
        const el = qs(id);
        if (el) {
            el.addEventListener('change', async (e) => {
                await SettingsService.saveSetting(key, e.target.checked);
            });
        }
    };

    attachToggle('toggleCheatSheet', SettingsService.KEYS.PREF_CHEAT_SHEET);
    attachToggle('toggleHints', SettingsService.KEYS.PREF_HINTS);

    // Custom binding for Sound handling cascading SFX + BGM overrides
    const soundToggle = qs('toggleSound');
    if (soundToggle) {
        soundToggle.addEventListener('change', async (e) => {
            const enabled = e.target.checked;

            // Async commit bridging native music parity back to schema
            await SettingsService.saveSetting(SettingsService.KEYS.PREF_SOUND, enabled);

            // Execute synchronous hardware locks
            audioManager.setSoundEnabled(enabled);
            audioManager.setMusicEnabled(enabled);

            // Execute programmatic BGM recovery
            if (enabled) {
                const landing = qs('screen-landing');
                const map = qs('screen-world-map');
                const game = qs('screen-game');

                if (landing && landing.classList.contains('active-screen')) {
                    audioManager.playMusic('landing');
                } else if (map && map.classList.contains('active-screen')) {
                    audioManager.playMusic('world-map');
                } else if (game && game.classList.contains('active-screen')) {
                    audioManager.playMusic('gameplay');
                }
            }
        });
    }

    // Khusus untuk Cheat Sheet, langsung ubah visibilitas UI secara real-time
    const cheatToggle = qs('toggleCheatSheet');
    if (cheatToggle) {
        cheatToggle.addEventListener('change', (e) => {
            toggleCheatSheetVisibility(e.target.checked);
        });
    }

    const btnSettingBack = qs('btnSettingBack');
    if (btnSettingBack) {
        btnSettingBack.addEventListener('click', () => toggleSettingPage(false));
    }
}
