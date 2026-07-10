/* ========================================================================= */
/* GAME / LEVEL.JS                                                          */
/* Memuat data level dari file JSON (fetch), menyimpan progres pemain,     */
/* dan merender daftar level di halaman "PILIH LEVEL".                     */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { ProgressService } from '../services/progress.service.js';
import { LevelService } from '../services/level.service.js';
import { setMap, setRobotPos } from '../services/game-state.service.js';
import { renderBoard } from './board.js';
import { hideOverlay } from '../ui/overlay.js';
import { clearLog, logMsg } from '../ui/console.js';
import { updateLevelBadge, updateScore } from './renderer.js';

let currentLevelIndex = 0;
let unlockedLevel = 0;

export function getCurrentLevelIndex() {
    return currentLevelIndex;
}

export async function getCurrentLevel() {
    return await LevelService.getLevelById(currentLevelIndex);
}

export async function isLastLevel() {
    const count = await LevelService.getLevelCount();
    return currentLevelIndex === count - 1;
}

/**
 * Memuat level tertentu ke dalam state permainan & memperbarui DOM
 * (badge level, isi editor, papan, log).
 * @param {number} index
 */
export async function loadLevel(index) {
    currentLevelIndex = index;
    await ProgressService.saveProgress({ lastLevel: index });

    const level = await LevelService.getLevelById(index);
    const count = await LevelService.getLevelCount();

    updateLevelBadge(level.level, count);
    const objectiveText = qs('objectiveText');
    const tipText = qs('tipText');

    if (objectiveText) {
        objectiveText.innerText = `Kumpulkan ${level.totalCoins} bintang pada papan ini.`;
    }
    if (tipText) {
        tipText.innerText = level.level === 1
            ? 'Mulai dari jalur paling aman dan perhatikan posisi awal robot.'
            : 'Rancang lintasan singkat untuk tetap efisien dan aman.';
    }

    // Editor kode di-isi ulang lewat callback agar level.js tidak perlu tahu
    // detail implementasi editor (textarea biasa ataupun Monaco Editor).
    setEditorValue(level.starterCode);

    setMap(level.map);
    setRobotPos(level.robotStart.x, level.robotStart.y);
    renderBoard();
    updateScore(0, level.totalCoins);
    hideOverlay();
    clearLog();

    if (index === 0) {
        logMsg('Selamat datang! Ketik kodemu dan tekan Jalankan.');
    } else {
        logMsg(`🎉 Level ${level.level} dimulai!\n\nTarget:\nKumpulkan ${level.totalCoins} bintang.`, 'log-success');
    }
}

// Diisi oleh main.js saat inisialisasi Monaco Editor, supaya level.js tidak
// perlu bergantung langsung pada modul editor.
let editorSetValueFn = null;
export function registerEditorSetValue(fn) {
    editorSetValueFn = fn;
}
function setEditorValue(value) {
    if (editorSetValueFn) editorSetValueFn(value);
}

/** Menandai level saat ini selesai & membuka level berikutnya jika perlu. */
export async function unlockNextLevelIfNeeded() {
    await ProgressService.unlockLevel(currentLevelIndex + 1);
}

