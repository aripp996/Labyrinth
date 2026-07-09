/* ========================================================================= */
/* UI / NAVIGATION.JS                                                       */
/* Mengatur perpindahan antar "screen" (Login, Register, Menu, Game) yang   */
/* jadi inti perilaku SPA (Single Page Application) pada project ini.       */
/* ========================================================================= */
import { qs } from '../utils/helper.js';

const SCREENS = {
    login: 'screen-login',
    register: 'screen-register',
    menu: 'screen-menu',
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
}

/**
 * Logout dengan konfirmasi. Kembali ke layar login jika user konfirmasi.
 * @param {Function} onConfirmed - dijalankan jika user meng-konfirmasi logout.
 */
export function logoutSPA(onConfirmed) {
    const confirmLogout = confirm('Apakah Anda yakin ingin keluar?');
    if (confirmLogout) {
        onConfirmed();
        showScreen('login');
    }
}

/**
 * Toggle antara Menu Utama <-> Halaman Level.
 * @param {boolean} showLevel
 */
export function toggleLevelPage(showLevel) {
    if (showLevel) {
        qs('menuPage').classList.add('hidden');
        qs('settingPage').classList.add('hidden');
        qs('levelPage').classList.remove('hidden');
    } else {
        qs('levelPage').classList.add('hidden');
        qs('menuPage').classList.remove('hidden');
    }
}

