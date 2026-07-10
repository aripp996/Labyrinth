/* ========================================================================= */
/* UI / LANDING.JS                                                          */
/* Modul untuk menangani interaksi pada Landing Screen pertama kali dibuka  */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { showModal } from './modal.js';
import { showScreen } from './navigation.js';

export function initLanding() {
    console.log('[TRACE] initLanding() executed');
    const btnStart = qs('btnLandingStart');
    if (btnStart) {
        btnStart.addEventListener('click', () => {
            console.log('[TRACE] Landing Page -> Start Button Clicked!');
            // Tampilkan login required modal sebelum mengizinkan pemain masuk ke menu Login
            showModal({
                title: 'Login Required',
                message: 'You need to log in before starting your adventure.',
                icon: 'fa-solid fa-lock',
                confirmText: 'Login',
                cancelText: 'Back',
                onConfirm: () => {
                    // Pindah ke halaman Login jika ditekan
                    showScreen('login');
                }
            });
        });
    }
}
