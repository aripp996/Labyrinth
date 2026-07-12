/* ========================================================================= */
/* UI / NAVIGATION.JS                                                       */
/* Mengatur perpindahan antar "screen" (Login, Register, Menu, Game) yang   */
/* jadi inti perilaku SPA (Single Page Application) pada project ini.       */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { showModal } from './modal.js';
import { audioManager } from '../assets/audio/audio-manager.js';

const SCREENS = {
    landing: 'screen-landing',
    login: 'screen-login',
    register: 'screen-register',
    menu: 'screen-menu',
    'world-map': 'screen-world-map',
    game: 'screen-game'
};

/**
 * Menampilkan satu screen dan memastikan SEMUA screen lain benar-benar
 * disembunyikan.
 *
 * Sebelumnya ada 2 fungsi terpisah (switchAuthScreen untuk login<->register,
 * navigateSPA untuk menu<->game) yang masing-masing hanya toggle sepasang
 * screen. Akibatnya saat login sukses lalu pindah ke menu, screen-login
 * tidak pernah ikut disembunyikan -> tetap "active-screen" (display:flex) di
 * belakang layar lain, sehingga judul & dekorasinya menembus ke celah-celah
 * panel di atasnya. Fungsi tunggal ini menutup SEMUA screen yang bukan
 * target, jadi tidak ada lagi screen "nyangkut" aktif secara tidak sengaja.
 *
 * @param {'login'|'register'|'menu'|'game'} target
 */
export function showScreen(target) {
    Object.entries(SCREENS).forEach(([name, id]) => {
        const el = qs(id);
        const isTarget = name === target;

        el.classList.toggle('hidden', !isTarget);
        el.classList.toggle('active-screen', isTarget);

        // screen-game memakai flex-col sebagai arah layout; kelas "flex"
        // tambahan ini hanya jaga-jaga redundansi dengan .active-screen.
        if (name === 'game') {
            el.classList.toggle('flex', isTarget);
        }
    });

    if (target === 'menu' || target === 'world-map') {
        audioManager.playMusic('world-map');
    } else if (target === 'game') {
        audioManager.playMusic('gameplay');
    } else if (target !== 'landing') {
        audioManager.stopMusic();
    }
}

/**
 * Logout dengan konfirmasi custom modal.
 * @param {Function} onConfirmed - dijalankan jika user meng-konfirmasi logout.
 */
export function logoutSPA(onConfirmed) {
    showModal({
        title: 'LOGOUT',
        message: 'Apakah Anda yakin ingin keluar dari sesi permainan ini?',
        icon: 'fa-solid fa-person-walking-arrow-right',
        confirmText: 'KELUAR',
        cancelText: 'BATAL',
        onConfirm: () => {
            onConfirmed();
            showScreen('login');
        }
    });
}


