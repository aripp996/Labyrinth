/* ========================================================================= */
/* GAME / RENDERER.JS                                                       */
/* Update elemen DOM ringan seputar HUD permainan (skor & badge level).    */
/* Pemisahan dari board.js karena ini bukan bagian dari grid papan itu     */
/* sendiri, melainkan elemen HUD di sekitarnya.                            */
/* ========================================================================= */
import { qs } from '../utils/helper.js';

/**
 * Memperbarui teks skor "x / total" di header game.
 * @param {number} collected
 * @param {number} total
 */
export function updateScore(collected, total) {
    qs('scoreText').innerText = `${collected} / ${total}`;

    const progressText = qs('progressText');
    const progressFill = qs('progressFill');
    if (progressText && progressFill) {
        const progress = total > 0 ? Math.round((collected / total) * 100) : 0;
        progressText.innerText = `${progress}%`;
        progressFill.style.width = `${progress}%`;
    }
}

/**
 * Memperbarui badge "LEVEL x / y" di header game.
 * @param {number} levelNumber
 * @param {number} totalLevels
 */
export function updateLevelBadge(levelNumber, totalLevels) {
    qs('levelBadge').innerText = `LEVEL ${levelNumber} / ${totalLevels}`;
}

/**
 * Mengatur tampilan tombol JALANKAN & RESET selama eksekusi kode berjalan.
 * @param {boolean} isRunning
 */
export function setRunButtonState(isRunning) {
    const runBtn = qs('runBtn');
    const resetBtn = qs('resetBtnTop');

    runBtn.disabled = isRunning;
    resetBtn.disabled = isRunning;
    resetBtn.classList.toggle('opacity-50', isRunning);
    resetBtn.classList.toggle('cursor-not-allowed', isRunning);
    runBtn.innerHTML = isRunning
        ? '<i class="fa-solid fa-spinner fa-spin mr-2"></i> MENJALANKAN...'
        : '<i class="fa-solid fa-play mr-2"></i> JALANKAN';
}
