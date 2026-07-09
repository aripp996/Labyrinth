/* ========================================================================= */
/* UI / OVERLAY.JS                                                          */
/* Overlay status akhir level (sukses/gagal) + Mission Rating (bintang).   */
/* ========================================================================= */
import { qs } from '../utils/helper.js';

export function hideOverlay() {
    const overlay = qs('statusOverlay');
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
}

export function showOverlay() {
    const overlay = qs('statusOverlay');
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
}

/* ------------------------- MISSION RATING (BINTANG) ------------------------ */
// Generic star calculator — bekerja untuk level manapun secara otomatis.
// Tidak ada if-else per level: hanya membandingkan (actual vs level.optimalMoves).
//
// Threshold:
//   actual === optimal        -> 3 bintang, "Perfect!"
//   actual <= optimal + 3     -> 2 bintang, "Good!"
//   actual >  optimal + 3     -> 1 bintang, "Completed"
export function calculateStars(actualCommands, optimalMoves) {
    if (actualCommands <= optimalMoves) {
        return {
            stars: 3,
            label: 'Perfect!',
            desc: 'Excellent! Kamu menyelesaikan level dengan sangat efisien.'
        };
    }
    if (actualCommands <= optimalMoves + 3) {
        return {
            stars: 2,
            label: 'Good!',
            desc: 'Bagus! Level berhasil diselesaikan dengan beberapa langkah tambahan.'
        };
    }
    return {
        stars: 1,
        label: 'Completed',
        desc: 'Level berhasil diselesaikan, tetapi masih bisa dioptimalkan.'
    };
}

export function renderStarString(starCount) {
    return '⭐'.repeat(starCount);
}

/**
 * Menampilkan overlay akhir level (sukses/gagal), termasuk Mission Rating.
 *
 * @param {Object} params
 * @param {boolean} params.isSuccess
 * @param {string} params.desc
 * @param {number|null} params.actualCommands
 * @param {Object} params.level - objek level aktif (butuh .optimalMoves)
 * @param {boolean} params.isLastLevel
 * @param {Function} params.onNext - handler tombol lanjut (level sukses, bukan terakhir)
 * @param {Function} params.onRestart - handler tombol main lagi (level terakhir sukses)
 * @param {Function} params.onReset - handler tombol coba lagi / reset (gagal)
 */
export function showEndScreen({ isSuccess, desc, actualCommands = null, level, isLastLevel, onNext, onRestart, onReset }) {
    const title = qs('statusText');
    const descText = qs('statusDesc');
    const icon = qs('statusIcon');
    const nextBtn = qs('nextBtn');
    const ratingBlock = qs('ratingBlock');

    showOverlay();
    descText.innerText = desc;

    if (isSuccess) {
        title.className = 'text-3xl font-black text-green-500 mb-2';

        const result = calculateStars(actualCommands, level.optimalMoves);

        qs('ratingStars').innerText = renderStarString(result.stars);
        qs('ratingLabel').innerText = result.label;
        qs('ratingDesc').innerText = result.desc;
        qs('commandsUsedText').innerText = actualCommands;
        qs('optimalMovesText').innerText = level.optimalMoves;
        ratingBlock.classList.remove('hidden');

        if (isLastLevel) {
            title.innerText = 'SELAMAT!';
            icon.className = 'fa-solid fa-trophy text-6xl text-yellow-400 mb-4 drop-shadow-md';
            nextBtn.innerHTML = 'MAIN LAGI <i class="fa-solid fa-rotate-left ml-2"></i>';
            nextBtn.onclick = onRestart;
        } else {
            title.innerText = 'LEVEL SELESAI!';
            icon.className = 'fa-solid fa-award text-6xl text-yellow-400 mb-4 drop-shadow-md';
            nextBtn.innerHTML = 'LANJUT <i class="fa-solid fa-forward-step ml-2"></i>';
            nextBtn.onclick = onNext;
        }
    } else {
        ratingBlock.classList.add('hidden');
        title.innerText = 'YAHH GAGAL!';
        title.className = 'text-3xl font-black text-red-500 mb-2';
        icon.className = 'fa-solid fa-face-frown-open text-6xl text-red-400 mb-4 drop-shadow-md';
        nextBtn.innerHTML = 'COBA LAGI <i class="fa-solid fa-rotate-right ml-2"></i>';
        nextBtn.onclick = onReset;
    }
}
