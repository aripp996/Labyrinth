/* ========================================================================= */
/* UI / SETTING.JS                                                          */
/* Halaman Pengaturan: pemilihan bahasa koding yang dipakai di editor.      */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { SettingsService } from '../services/settings.service.js';
import { toggleCheatSheetVisibility } from './cheatsheet.js';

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
    if (qs('toggleSound')) qs('toggleSound').checked = !!prefs.sound;
    if (qs('toggleHints')) qs('toggleHints').checked = !!prefs.hints;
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

    attachToggle('toggleCheatSheet', SettingsService.KEYS.CHEAT_SHEET);
    attachToggle('toggleSound', SettingsService.KEYS.SOUND);
    attachToggle('toggleHints', SettingsService.KEYS.HINTS);

    // Khusus untuk Cheat Sheet, langsung ubah visibilitas UI secara real-time
    const cheatToggle = qs('toggleCheatSheet');
    if (cheatToggle) {
        cheatToggle.addEventListener('change', (e) => {
            setPref(StorageKeys.PREF_CHEAT_SHEET, e.target.checked);
            toggleCheatSheetVisibility(e.target.checked);
        });
    }

    const btnSettingBack = qs('btnSettingBack');
    if (btnSettingBack) {
        btnSettingBack.addEventListener('click', () => toggleSettingPage(false));
    }
}
