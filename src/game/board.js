/* ========================================================================= */
/* GAME / BOARD.JS                                                          */
/* Modul khusus untuk merender papan grid ke DOM. Tidak menyimpan state.    */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { getCurrentMap, getRobotPos } from '../services/game-state.service.js';

const BOARD_SIZE = 5;

/** Menggambar ulang seluruh grid papan + posisi robot saat ini. */
export function renderBoard() {
    const board = qs('gameBoard');
    const currentMap = getCurrentMap();
    const robotPos = getRobotPos();

    board.innerHTML = '';
    for (let y = 0; y < BOARD_SIZE; y++) {
        for (let x = 0; x < BOARD_SIZE; x++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            if (currentMap[y][x] === 1) cell.classList.add('wall');
            if (currentMap[y][x] === 2) cell.classList.add('coin');
            if (robotPos.x === x && robotPos.y === y) cell.classList.add('robot');
            board.appendChild(cell);
        }
    }
}

