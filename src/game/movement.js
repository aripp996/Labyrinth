/* ========================================================================= */
/* GAME / MOVEMENT.JS                                                       */
/* "Mesin" utama permainan: menjalankan kode baris-per-baris, memvalidasi   */
/* collision, memindahkan robot, dan menentukan hasil akhir level.          */
/* ========================================================================= */
import { delay, parseCodeLines } from '../utils/helper.js';
import { logMsg, clearLog } from '../ui/console.js';
import { showEndScreen, hideOverlay } from '../ui/overlay.js';
import { setRunButtonState, updateScore } from './renderer.js';
import { renderBoard } from './board.js';
import { computeNextPosition, MOVE_DELTAS } from './robot.js';
import { isOutOfBounds, isWall, isCollectible, collectAt } from './collision.js';
import {
    setMap,
    setRobotPos,
    getCurrentMap,
    getRobotPos,
    incrementCollectedCoins,
    getCollectedCoins,
    setCollectedCoins
} from '../services/game-state.service.js';
import {
    getCurrentLevel,
    isLastLevel,
    unlockNextLevelIfNeeded,
    getCurrentLevelIndex,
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
export async function initGame() {
    const level = await getCurrentLevel();
    setMap(level.map);
    setRobotPos(level.robotStart.x, level.robotStart.y);
    setCollectedCoins(0);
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
        await initGame();
        clearLog();

        const lines = parseCodeLines(getEditorCode());
        logMsg('Memulai langkah...', 'log-active');

        const level = await getCurrentLevel();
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
                emitEndScreen(false, 'Kode yang kamu ketik tidak dikenali.', null, await getCurrentLevel(), await isLastLevel());
                break;
            }

            const nextPos = computeNextPosition(cmd, getRobotPos());

            if (isOutOfBounds(nextPos.x, nextPos.y)) {
                logMsg('Awas jatuh! Keluar batas.', 'log-error');
                errorOccurred = true;
                emitEndScreen(false, 'Karaktermu keluar dari area permainan!', null, await getCurrentLevel(), await isLastLevel());
                break;
            }

            if (isWall(getCurrentMap(), nextPos.x, nextPos.y)) {
                logMsg('Aduh! Menabrak blok.', 'log-error');
                errorOccurred = true;
                emitEndScreen(false, 'Karaktermu menabrak halangan.', null, await getCurrentLevel(), await isLastLevel());
                break;
            }

            setRobotPos(nextPos.x, nextPos.y);
            renderBoard();
        }

        if (!errorOccurred) {
            const collected = getCollectedCoins();
            if (collected === level.totalCoins) {
                logMsg('Hore! Level Selesai.', 'log-success');
                const actualCommands = lines.length;
                const isFinal = await isLastLevel();
                const finishMsg = isFinal
                    ? 'Kamu berhasil menyelesaikan seluruh level!'
                    : 'Kamu berhasil menyelesaikan tantangan ini!';
                await unlockNextLevelIfNeeded();
                emitEndScreen(true, finishMsg, actualCommands, await getCurrentLevel(), isFinal);
            } else {
                logMsg(`Masih kurang ${level.totalCoins - collected} bintang.`, 'log-error');
                emitEndScreen(false, 'Kodenya selesai, tapi masih ada bintang yang tertinggal.', null, await getCurrentLevel(), await isLastLevel());
            }
        }
    } finally {
        isExecuting = false;
        setRunButtonState(false);
    }
}

/** Melanjutkan ke level berikutnya dengan sedikit jeda & log transisi. */
export async function nextLevel() {
    // Note: getLevels is no longer directly in game/level.js, we need LevelService
    const { LevelService } = await import('../services/level.service.js');
    const currentIndex = getCurrentLevelIndex();
    const count = await LevelService.getLevelCount();
    if (currentIndex >= count - 1 || isExecuting) return;

    isExecuting = true;
    setRunButtonState(true);

    hideOverlay();
    clearLog();

    const current = await getCurrentLevel();
    logMsg(`Level ${current.level} selesai!`, 'log-success');

    const nextLevelData = await LevelService.getLevelById(currentIndex + 1);
    logMsg(`Memuat Level ${nextLevelData.level}...`, 'log-active');

    await delay(1000);
    await loadLevel(currentIndex + 1);

    isExecuting = false;
    setRunButtonState(false);
}

/** Kembalikan UI & Reset Board ke awal */
export async function resetGame() {
    if (isExecuting) return;
    hideOverlay();
    await initGame();
    clearLog();
    logMsg('Papan diatur ulang. Ayo coba lagi!');
}

/** Kembali ke Level 1 (dipakai tombol "MAIN LAGI" setelah menamatkan game). */
export async function restartGame() {
    await loadLevel(0);
}

function emitEndScreen(isSuccess, desc, actualCommands = null, levelData, isLast) {
    showEndScreen({
        isSuccess,
        desc,
        actualCommands,
        level: levelData,
        isLastLevel: isLast,
        onNext: nextLevel,
        onRestart: restartGame,
        onReset: resetGame
    });
}

