/* ========================================================================= */
/* UI / LANDING.JS                                                          */
/* Modul untuk menangani interaksi pada Landing Screen pertama kali dibuka  */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { showModal } from './modal.js';
import { showScreen } from './navigation.js';
import { audioManager } from '../assets/audio/audio-manager.js';

export function initLanding() {
    console.log('[TRACE] initLanding() executed');
    const btnStart = qs('btnLandingStart');

    let isLandingActive = true;

    const playLandingMusic = () => {
        if (isLandingActive) {
            audioManager.playMusic('landing');
        }
        document.removeEventListener('click', playLandingMusic);
    };

    // Autoplay compliance: Wait for arbitrary DOM interaction
    document.addEventListener('click', playLandingMusic);

    if (btnStart) {
        btnStart.addEventListener('click', () => {
            console.log('[TRACE] Landing Page -> Start Button Clicked!');

            isLandingActive = false;
            audioManager.stopMusic();

            // Tampilkan login required modal sebelum mengizinkan pemain masuk ke menu Login
            showModal({
                title: 'Login Required',
                message: 'You need to log in before starting your adventure.',
                icon: 'fa-solid fa-lock',
                confirmText: 'Login',
                cancelText: 'Back',
                onConfirm: () => {
                    showScreen('login');
                }
            });
        });
    }
}
