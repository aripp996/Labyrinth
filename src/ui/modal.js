/* ========================================================================= */
/* UI / MODAL.JS                                                            */
/* Modul untuk mengontrol modal konfirmasi reusable tanpa alert() / confirm()*/
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { audioManager } from '../assets/audio/audio-manager.js';

let activeConfirmCallback = null;

export function initModal() {
    qs('modalBtnCancel').addEventListener('click', hideModal);

    qs('modalBtnConfirm').addEventListener('click', () => {
        if (activeConfirmCallback) {
            activeConfirmCallback();
        }
        hideModal();
    });
}

/**
 * Memunculkan modal dengan animasi.
 * @param {Object} options 
 * @param {string} options.title - Judul modal
 * @param {string} options.message - Pesan paragraf
 * @param {string} options.icon - Kelas FontAwesome (default fa-circle-info)
 * @param {string} options.confirmText - Label tombol YA
 * @param {string} options.cancelText - Label tombol BATAL
 * @param {Function} options.onConfirm - Dijalankan saat tombol diklik
 */
export function showModal({
    title = 'KONFIRMASI',
    message = 'Apakah Anda yakin?',
    icon = 'fa-solid fa-circle-info',
    confirmText = 'YA',
    cancelText = 'BATAL',
    onConfirm
}) {
    activeConfirmCallback = onConfirm;

    audioManager.playSFX('popup-open');

    // Setup UI Text
    qs('modalTitle').innerText = title;
    qs('modalMessage').innerText = message;
    qs('modalIcon').className = `${icon} text-2xl`;
    qs('modalBtnConfirm').innerText = confirmText;
    qs('modalBtnCancel').innerText = cancelText;

    // Tampilkan base container tanpa animasi (display block)
    const overlay = qs('baseModal');
    const box = qs('modalContentBox');

    overlay.classList.remove('hidden');

    // Beri jeda sangat kecil sebelum animasi berjalan agar transisi CSS terpancing
    requestAnimationFrame(() => {
        overlay.classList.remove('opacity-0');
        overlay.classList.add('opacity-100');

        box.classList.remove('scale-95');
        box.classList.add('scale-100');
    });
}

export function hideModal() {
    const overlay = qs('baseModal');
    const box = qs('modalContentBox');

    audioManager.playSFX('popup-close');

    // Jalankan efek sembunyi
    overlay.classList.remove('opacity-100');
    overlay.classList.add('opacity-0');

    box.classList.remove('scale-100');
    box.classList.add('scale-95');

    // Tunggu durasi CSS (300ms) sebelum menyembunyikan display secara hard
    setTimeout(() => {
        overlay.classList.add('hidden');
        activeConfirmCallback = null;
    }, 300);
}
