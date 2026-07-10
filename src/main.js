/* ========================================================================= */
/* MAIN.JS                                                                  */
/* Entry point aplikasi. Menyambungkan semua modul (auth, game, ui,        */
/* storage) dan memasang event listener tombol-tombol di index.html.       */
/* ========================================================================= */
import { qs } from './utils/helper.js';
import { initLanding } from './ui/landing.js';
import { initModal } from './ui/modal.js';
import { initLogin } from './auth/login.js';
import { initRegister } from './auth/register.js';
import { showScreen, logoutSPA } from './ui/navigation.js';
import { toggleSettingPage, initSettingsUI } from './ui/setting.js';
import { createEditor, getEditorValue, setEditorValue, setEditorLanguage } from './ui/editor.js';
import { loadLevel, registerEditorSetValue } from './game/level.js';
import { LevelService } from './services/level.service.js';
import { executeCode, resetGame, nextLevel, registerEditorGetValue } from './game/movement.js';
import { initCheatSheet, toggleCheatSheetVisibility } from './ui/cheatsheet.js';
import { SettingsService } from './services/settings.service.js';
import { renderWorldMap } from './ui/world-map.js';

async function bootstrap() {
    console.log('[TRACE] main.js bootstrap() started');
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
    console.log('[TRACE] Awaiting LevelService.fetchLevels()');
    await LevelService.fetchLevels();
    console.log('[TRACE] LevelService.fetchLevels() complete');

    /* --------------------------- UI --------------------------------------- */
    console.log('[TRACE] Prior to initLanding');
    initLanding();
    initModal();
    initCheatSheet('cheatSheetContainer');
    const prefs = await SettingsService.getSettings();
    toggleCheatSheetVisibility(prefs.cheatSheet);

    /* --------------------------- MONACO EDITOR ---------------------------- */
    createEditor('codeEditor', '', 'python');
    registerEditorGetValue(getEditorValue);
    registerEditorSetValue(setEditorValue);

    /* ----------------------------- MAIN MENU ------------------------------ */
    qs('btnStart').addEventListener('click', async () => {
        showScreen('world-map');
        await renderWorldMap(async (index) => {
            showScreen('game');
            await loadLevel(index);
        });
    });

    qs('btnShowSetting').addEventListener('click', () => toggleSettingPage(true));

    qs('btnLogout').addEventListener('click', () => {
        logoutSPA(() => {
            // Nothing to clean up
        });
    });

    /* ---------------------------- WORLD MAP ------------------------------- */
    qs('btnMapBack').addEventListener('click', () => {
        showScreen('menu');
    });

    /* --------------------------- SETTING PAGE ------------------------------ */
    initSettingsUI();

    /* ----------------------------- GAME SCREEN ----------------------------- */
    qs('btnBackToMap').addEventListener('click', async () => {
        showScreen('world-map');
        await renderWorldMap(async (index) => {
            showScreen('game');
            await loadLevel(index);
        });
    });
    qs('runBtn').addEventListener('click', executeCode);
    qs('resetBtnTop').addEventListener('click', resetGame);
    qs('btnOverlayReset').addEventListener('click', resetGame);
    // nextBtn.onclick dipasang secara dinamis oleh ui/overlay.js (showEndScreen),
    // karena aksinya berubah tergantung sukses/gagal/level terakhir.

}

bootstrap();
