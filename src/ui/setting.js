/* ========================================================================= */
/* UI / SETTING.JS                                                          */
/* Halaman Pengaturan: pemilihan bahasa koding yang dipakai di editor.      */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { getPreferences, setPref, StorageKeys } from '../storage/storage.js';
import { toggleCheatSheetVisibility } from './cheatsheet.js';

/**
 * Toggle antara Menu Utama <-> Halaman Pengaturan.
 * @param {boolean} showSetting
 */
export function toggleSettingPage(showSetting) {
    if (showSetting) {
        qs('menuPage').classList.add('hidden');
        qs('settingPage').classList.remove('hidden');
        loadSettingsToUI();
    } else {
        qs('settingPage').classList.add('hidden');
        qs('menuPage').classList.remove('hidden');
    }
}

/**
 * Menerapkan nilai preference ke toggle switch HTML saat halaman dibuka
 */
function loadSettingsToUI() {
    const prefs = getPreferences();
    if (qs('toggleCheatSheet')) qs('toggleCheatSheet').checked = prefs.cheatSheet;
    if (qs('toggleSound')) qs('toggleSound').checked = prefs.sound;
    if (qs('toggleHints')) qs('toggleHints').checked = prefs.hints;
}

/**
 * Inisialisasi event listener untuk setiap toggle switch
 */
export function initSettingsUI() {
    const attachToggle = (id, storageKey) => {
        const el = qs(id);
        if (el) {
            el.addEventListener('change', (e) => {
                setPref(storageKey, e.target.checked);
            });
        }
    };

    attachToggle('toggleCheatSheet', StorageKeys.PREF_CHEAT_SHEET);
    attachToggle('toggleSound', StorageKeys.PREF_SOUND);
    attachToggle('toggleHints', StorageKeys.PREF_HINTS);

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
