/* ========================================================================= */
/* SERVICES / GAME-STATE.SERVICE.JS                                          */
/* Layanan murni untuk menyimpan status permainan saat ini (State Management)   */
/* Tidak memiliki logika bisnis rumit, hanya getter dan setter untuk data.   */
/* ========================================================================= */

let currentMap = [];
let collectedCoins = 0;
let robotPos = { x: 0, y: 0 };

/* ----------------------------- MAP STATE ------------------------------ */

export function getCurrentMap() {
    return currentMap;
}

export function setMap(newMap) {
    currentMap = JSON.parse(JSON.stringify(newMap));
}

export function updateMapCell(x, y, value) {
    if (currentMap[y] && currentMap[y][x] !== undefined) {
        currentMap[y][x] = value;
    }
}

/* ----------------------------- COIN STATE ----------------------------- */

export function getCollectedCoins() {
    return collectedCoins;
}

export function setCollectedCoins(count) {
    collectedCoins = count;
}

export function incrementCollectedCoins() {
    collectedCoins += 1;
    return collectedCoins;
}

/* ----------------------------- ROBOT STATE ---------------------------- */

export function getRobotPos() {
    return { ...robotPos };
}

export function setRobotPos(x, y) {
    robotPos = { x, y };
}
