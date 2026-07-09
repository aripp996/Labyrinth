/* ========================================================================= */
/* MAIN.JS                                                                  */
/* Entry point aplikasi. Menyambungkan semua modul (auth, game, ui,        */
/* storage) dan memasang event listener tombol-tombol di index.html.       */
/* ========================================================================= */
import { qs } from './utils/helper.js';
import { initLogin } from './auth/login.js';
import { initRegister } from './auth/register.js';
import { showScreen, logoutSPA, toggleLevelPage } from './ui/navigation.js';
import { toggleSettingPage, saveLanguage, loadSavedLanguage } from './ui/setting.js';
import { createEditor, getEditorValue, setEditorValue, setEditorLanguage } from './ui/editor.js';
import { fetchLevels, loadLevel, renderLevelList, registerEditorSetValue } from './game/level.js';
import { executeCode, resetGame, nextLevel, registerEditorGetValue } from './game/movement.js';
import { initCheatSheet } from './ui/cheatsheet.js';

async function bootstrap() {
    /* ---------------------- AUTH: LOGIN & REGISTER ---------------------- */
    initLogin({
        onLoginSuccess: () => showScreen('menu')
    });

    initRegister({
        onRegisterSuccess: () => showScreen('login')
    });

    qs('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        showScreen('register');
    });

    qs('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        showScreen('login');
    });

    /* --------------------------- LEVEL DATA ------------------------------ */
    // Level dimuat dari file JSON terpisah (levels/level1.json ... level5.json)
    // lewat fetch(), bukan hardcoded di dalam kode JS.
    await fetchLevels();

    /* --------------------------- CHEAT SHEET ------------------------------ */
    initCheatSheet('cheatSheetContainer');

    /* --------------------------- MONACO EDITOR ---------------------------- */
    const savedLanguage = loadSavedLanguage() || 'python';
    createEditor('codeEditor', '', savedLanguage);
    registerEditorGetValue(getEditorValue);
    registerEditorSetValue(setEditorValue);

    /* ----------------------------- MAIN MENU ------------------------------ */
    qs('btnStart').addEventListener('click', () => {
        showScreen('game');
        loadLevel(0);
    });

    qs('btnShowLevel').addEventListener('click', () => {
        toggleLevelPage(true);
        renderLevelList((index) => {
            toggleLevelPage(false);
            showScreen('game');
            loadLevel(index);
        });
    });

    qs('btnShowSetting').addEventListener('click', () => toggleSettingPage(true));

    qs('btnLogout').addEventListener('click', () => {
        logoutSPA(() => {
            // Tidak ada state game yang perlu dibersihkan; layar login akan
            // ditampilkan ulang oleh goToLoginScreen() di dalam logoutSPA().
        });
    });

    /* ---------------------------- LEVEL PAGE ------------------------------ */
    qs('btnLevelBack').addEventListener('click', () => toggleLevelPage(false));

    /* --------------------------- SETTING PAGE ------------------------------ */
    qs('btnSaveLanguage').addEventListener('click', () => {
        saveLanguage((language) => setEditorLanguage(language));
    });
    qs('btnSettingBack').addEventListener('click', () => toggleSettingPage(false));

    /* ----------------------------- GAME SCREEN ----------------------------- */
    qs('btnBackToMenu').addEventListener('click', () => showScreen('menu'));
    qs('runBtn').addEventListener('click', executeCode);
    qs('resetBtnTop').addEventListener('click', resetGame);
    qs('btnOverlayReset').addEventListener('click', resetGame);
    // nextBtn.onclick dipasang secara dinamis oleh ui/overlay.js (showEndScreen),
    // karena aksinya berubah tergantung sukses/gagal/level terakhir.

    // Terapkan bahasa Monaco Editor sesuai pilihan tersimpan saat halaman dimuat.
    if (savedLanguage) setEditorLanguage(savedLanguage);
}

bootstrap();
