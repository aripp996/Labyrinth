/* ========================================================================= */
/* GAME / LEVEL.JS                                                          */
/* Memuat data level dari file JSON (fetch), menyimpan progres pemain,     */
/* dan merender daftar level di halaman "PILIH LEVEL".                     */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { getUnlockedLevel, setUnlockedLevel, setLastLevel } from '../storage/storage.js';
import { initBoard, renderBoard } from './board.js';
import { resetRobotPosition } from './robot.js';
import { hideOverlay } from '../ui/overlay.js';
import { clearLog, logMsg } from '../ui/console.js';
import { updateLevelBadge, updateScore } from './renderer.js';

// Daftar file level. Setiap level disimpan terpisah dari kode (levels/levelN.json)
// dan dimuat lewat fetch() saat aplikasi berjalan, bukan di-hardcode di JS.
const LEVEL_FILES = [
    '/levels/level1.json',
    '/levels/level2.json',
    '/levels/level3.json',
    '/levels/level4.json',
    '/levels/level5.json'
];

let levels = [];
let currentLevelIndex = 0;
let unlockedLevel = 0;

/** Mengambil seluruh file level.json lewat fetch dan menyimpannya di memori. */
export async function fetchLevels() {
    const responses = await Promise.all(LEVEL_FILES.map((path) => fetch(path)));
    const fetchedLevels = await Promise.all(responses.map((res) => res.json()));

    // Dynamically scale mapping to 20 levels (using Level 5 as the template for 6-20)
    levels = [...fetchedLevels];
    const templateLevel = levels[levels.length - 1];

    for (let i = levels.length; i < 20; i++) {
        const generatedLevel = JSON.parse(JSON.stringify(templateLevel));
        generatedLevel.level = i + 1;
        levels.push(generatedLevel);
    }

    unlockedLevel = getUnlockedLevel();
    return levels;
}

export function getLevels() {
    return levels;
}

export function getCurrentLevelIndex() {
    return currentLevelIndex;
}

export function getCurrentLevel() {
    return levels[currentLevelIndex];
}

export function isLastLevel() {
    return currentLevelIndex === levels.length - 1;
}

/**
 * Memuat level tertentu ke dalam state permainan & memperbarui DOM
 * (badge level, isi editor, papan, log).
 * @param {number} index
 */
export function loadLevel(index) {
    currentLevelIndex = index;
    setLastLevel(index);

    const level = levels[index];

    updateLevelBadge(level.level, levels.length);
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

    initBoard(level.map);
    resetRobotPosition(level.robotStart);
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
export function unlockNextLevelIfNeeded() {
    if (currentLevelIndex >= unlockedLevel) {
        unlockedLevel = currentLevelIndex + 1;
        setUnlockedLevel(unlockedLevel);
    }
}

/**
 * Merender daftar tombol level di halaman "PILIH LEVEL", mengunci level
 * yang belum terbuka.
 * @param {Function} onSelectLevel - dipanggil dengan index level saat diklik
 */
export function renderLevelList(onSelectLevel) {
    unlockedLevel = getUnlockedLevel();
    const list = qs('levelList');
    list.innerHTML = '';

    levels.forEach((level, index) => {
        const button = document.createElement('button');
        button.className = 'btn-casual w-full py-4 text-xl mb-3';

        if (index <= unlockedLevel) {
            button.innerHTML = `<i class="fa-solid fa-play mr-2"></i> LEVEL ${level.level}`;
            button.onclick = () => onSelectLevel(index);
        } else {
            button.disabled = true;
            button.style.opacity = '0.6';
            button.innerHTML = `<i class="fa-solid fa-lock mr-2"></i> LEVEL ${level.level}`;
        }

        list.appendChild(button);
    });
}
