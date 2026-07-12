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
import { createEditor, getEditorValue, setEditorValue } from './ui/editor.js';
import { loadLevel, registerEditorSetValue } from './game/level.js';
import { executeCode, resetGame, registerEditorGetValue } from './game/movement.js';
import { initCheatSheet, toggleCheatSheetVisibility } from './ui/cheatsheet.js';
import { SettingsService } from './services/settings.service.js';
import { ProgressService } from './services/progress.service.js';
import { renderWorldMap } from './ui/world-map.js';
import { isBackendAvailable } from './utils/api.js';

let editorInitialized = false;

function bootstrap() {
    console.log('[TRACE] main.js bootstrap() started');

    // Asynchronously ping backend once. Does not block main thread.
    isBackendAvailable();

    /* --------------------------- UI INSTANT --------------------------------------- */
    initLanding();
    initModal();
    initCheatSheet('cheatSheetContainer');

    /* ---------------------- AUTH: LOGIN & REGISTER ---------------------- */
    initLogin({
        onLoginSuccess: async () => {
            // Lazy load user-dependent configurations ONLY after auth
            const prefs = await SettingsService.getSettings();
            toggleCheatSheetVisibility(prefs.cheatSheet);
            await ProgressService.getProgress();
            showScreen('menu');
        }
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

    /* ----------------------------- MAIN MENU ------------------------------ */
    qs('btnStart').addEventListener('click', async () => {
        showScreen('world-map');
        // Level metadata lazy loaded inside renderWorldMap (getLevels)
        await renderWorldMap(async (index) => {
            showScreen('game');
            // Lazy load Heavy Monaco Editor only upon entering gameplay
            if (!editorInitialized) {
                createEditor('codeEditor', '', 'python');
                registerEditorGetValue(getEditorValue);
                registerEditorSetValue(setEditorValue);
                editorInitialized = true;
            }
            // Lazy load Individual JSON
            await loadLevel(index);
        });
    });

    qs('btnShowSetting').addEventListener('click', () => toggleSettingPage(true));

    qs('btnLogout').addEventListener('click', () => {
        logoutSPA(() => { });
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
}

bootstrap();
