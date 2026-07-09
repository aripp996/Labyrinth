/* ========================================================================= */
/* GAME / BOARD.JS                                                          */
/* Menyimpan state grid (currentMap) & merender papan 5x5 ke DOM.           */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { getRobotPos } from './robot.js';

const BOARD_SIZE = 5;

let currentMap = [];
let collectedCoins = 0;

/** Mengembalikan referensi map aktif (boleh dimutasi oleh collision.js). */
export function getCurrentMap() {
    return currentMap;
}

export function getCollectedCoins() {
    return collectedCoins;
}

export function incrementCollectedCoins() {
    collectedCoins += 1;
    return collectedCoins;
}

/**
 * Menyalin ulang map dari data level (deep clone) & mereset jumlah koin.
 * @param {Array<Array<number>>} levelMap
 */
export function initBoard(levelMap) {
    currentMap = JSON.parse(JSON.stringify(levelMap));
    collectedCoins = 0;
}

/** Menggambar ulang seluruh grid papan + posisi robot saat ini. */
export function renderBoard() {
    const board = qs('gameBoard');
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
