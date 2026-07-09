/* ========================================================================= */
/* UI / SETTING.JS                                                          */
/* Halaman Pengaturan: pemilihan bahasa koding yang dipakai di editor.      */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { getLanguage, setLanguage } from '../storage/storage.js';

/**
 * Toggle antara Menu Utama <-> Halaman Pengaturan.
 * @param {boolean} showSetting
 */
export function toggleSettingPage(showSetting) {
    if (showSetting) {
        qs('menuPage').classList.add('hidden');
        qs('settingPage').classList.remove('hidden');
    } else {
        qs('settingPage').classList.add('hidden');
        qs('menuPage').classList.remove('hidden');
    }
}

/**
 * Menyimpan bahasa koding yang dipilih user ke storage.
 * @param {Function} [onSaved] - callback opsional setelah bahasa disimpan
 *   (misalnya untuk mengganti bahasa syntax highlighting di Monaco Editor).
 */
export function saveLanguage(onSaved) {
    const language = document.querySelector('input[name="language"]:checked').value;
    setLanguage(language);
    alert('Bahasa berhasil disimpan.');
    toggleSettingPage(false);
    if (onSaved) onSaved(language);
}

/** Menerapkan bahasa tersimpan ke radio button saat halaman dimuat. */
export function loadSavedLanguage() {
    const saved = getLanguage();
    if (saved) {
        const radio = document.querySelector(`input[value="${saved}"]`);
        if (radio) radio.checked = true;
    }
    return saved;
}
