/* ========================================================================= */
/* GAME / MOVEMENT.JS                                                       */
/* "Mesin" utama permainan: menjalankan kode baris-per-baris, memvalidasi   */
/* collision, memindahkan robot, dan menentukan hasil akhir level.          */
/* ========================================================================= */
import { delay, parseCodeLines } from '../utils/helper.js';
import { logMsg, clearLog } from '../ui/console.js';
import { showEndScreen, hideOverlay } from '../ui/overlay.js';
import { setRunButtonState, updateScore } from './renderer.js';
import { renderBoard, initBoard, getCurrentMap, getCollectedCoins, incrementCollectedCoins } from './board.js';
import { resetRobotPosition, computeNextPosition, moveRobotTo, getRobotPos, MOVE_DELTAS } from './robot.js';
import { isOutOfBounds, isWall, isCollectible, collectAt } from './collision.js';
import {
    getCurrentLevel,
    isLastLevel,
    unlockNextLevelIfNeeded,
    getCurrentLevelIndex,
    getLevels,
    loadLevel
} from './level.js';

const STEP_DELAY_MS = 600;

let isExecuting = false;
let editorGetValueFn = null;

/** Didaftarkan oleh main.js agar movement.js tidak perlu tahu detail editor. */
export function registerEditorGetValue(fn) {
    editorGetValueFn = fn;
}

function getEditorCode() {
    return editorGetValueFn ? editorGetValueFn() : '';
}

/** Mereset papan & posisi robot ke kondisi awal level aktif (tanpa reload level). */
export function initGame() {
    const level = getCurrentLevel();
    initBoard(level.map);
    resetRobotPosition(level.robotStart);
    updateScore(0, level.totalCoins);
    renderBoard();
}

/** Menjalankan seluruh baris kode dari editor, langkah demi langkah. */
export async function executeCode() {
    if (isExecuting) return;
    isExecuting = true;
    setRunButtonState(true);

    try {
        hideOverlay();
        initGame();
        clearLog();

        const lines = parseCodeLines(getEditorCode());
        logMsg('Memulai langkah...', 'log-active');

        const level = getCurrentLevel();
        let errorOccurred = false;

        for (let i = 0; i < lines.length; i++) {
            if (errorOccurred) break;
            const cmd = lines[i];
            logMsg(`Step ${i + 1}\n${cmd}`, 'log-active');

            await delay(STEP_DELAY_MS);

            if (cmd === 'collect()') {
                const map = getCurrentMap();
                const robotPos = getRobotPos();
                if (isCollectible(map, robotPos.x, robotPos.y)) {
                    collectAt(map, robotPos.x, robotPos.y);
                    const collected = incrementCollectedCoins();
                    updateScore(collected, level.totalCoins);
                    logMsg('Yeay! Bintang didapatkan!', 'log-success');
                    renderBoard();
                } else {
                    logMsg('Ups, tidak ada bintang di sini.', 'log-error');
                }
                continue;
            }

            if (!MOVE_DELTAS[cmd]) {
                logMsg(`Kode salah: '${cmd}'`, 'log-error');
                errorOccurred = true;
                emitEndScreen(false, 'Kode yang kamu ketik tidak dikenali.');
                break;
            }

            const nextPos = computeNextPosition(cmd);

            if (isOutOfBounds(nextPos.x, nextPos.y)) {
                logMsg('Awas jatuh! Keluar batas.', 'log-error');
                errorOccurred = true;
                emitEndScreen(false, 'Karaktermu keluar dari area permainan!');
                break;
            }

            if (isWall(getCurrentMap(), nextPos.x, nextPos.y)) {
                logMsg('Aduh! Menabrak blok.', 'log-error');
                errorOccurred = true;
                emitEndScreen(false, 'Karaktermu menabrak halangan.');
                break;
            }

            moveRobotTo(nextPos);
            renderBoard();
        }

        if (!errorOccurred) {
            const collected = getCollectedCoins();
            if (collected === level.totalCoins) {
                logMsg('Hore! Level Selesai.', 'log-success');
                const actualCommands = lines.length;
                const finishMsg = isLastLevel()
                    ? 'Kamu berhasil menyelesaikan seluruh level!'
                    : 'Kamu berhasil menyelesaikan tantangan ini!';
                unlockNextLevelIfNeeded();
                emitEndScreen(true, finishMsg, actualCommands);
            } else {
                logMsg(`Masih kurang ${level.totalCoins - collected} bintang.`, 'log-error');
                emitEndScreen(false, 'Kodenya selesai, tapi masih ada bintang yang tertinggal.');
            }
        }
    } finally {
        isExecuting = false;
        setRunButtonState(false);
    }
}

/** Melanjutkan ke level berikutnya dengan sedikit jeda & log transisi. */
export async function nextLevel() {
    const levels = getLevels();
    const currentIndex = getCurrentLevelIndex();
    if (currentIndex >= levels.length - 1 || isExecuting) return;

    isExecuting = true;
    setRunButtonState(true);

    hideOverlay();
    clearLog();
    logMsg(`Level ${levels[currentIndex].level} selesai!`, 'log-success');
    logMsg(`Memuat Level ${levels[currentIndex + 1].level}...`, 'log-active');

    await delay(1000);
    loadLevel(currentIndex + 1);

    isExecuting = false;
    setRunButtonState(false);
}

/** Mengulang papan level aktif tanpa mengubah kode di editor. */
export function resetGame() {
    if (isExecuting) return;
    hideOverlay();
    initGame();
    clearLog();
    logMsg('Papan diatur ulang. Ayo coba lagi!');
}

/** Kembali ke Level 1 (dipakai tombol "MAIN LAGI" setelah menamatkan game). */
export function restartGame() {
    loadLevel(0);
}

function emitEndScreen(isSuccess, desc, actualCommands = null) {
    showEndScreen({
        isSuccess,
        desc,
        actualCommands,
        level: getCurrentLevel(),
        isLastLevel: isLastLevel(),
        onNext: nextLevel,
        onRestart: restartGame,
        onReset: resetGame
    });
}

