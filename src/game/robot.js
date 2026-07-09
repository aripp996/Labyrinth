/* ========================================================================= */
/* GAME / ROBOT.JS                                                          */
/* Menyimpan posisi robot & tabel delta pergerakan (kode -> arah).          */
/* ========================================================================= */

export const MOVE_DELTAS = {
    'move_right()': { dx: 1, dy: 0 },
    'move_left()': { dx: -1, dy: 0 },
    'move_down()': { dx: 0, dy: 1 },
    'move_up()': { dx: 0, dy: -1 }
};

let robotPos = { x: 0, y: 0 };

/** Mengembalikan posisi robot saat ini (salinan, bukan referensi). */
export function getRobotPos() {
    return { ...robotPos };
}

/**
 * Menaruh robot ke posisi awal level.
 * @param {{x:number,y:number}} start
 */
export function resetRobotPosition(start) {
    robotPos = { x: start.x, y: start.y };
}

/**
 * Menghitung posisi baru berdasarkan perintah kode, tanpa memindahkan robot.
 * @param {string} cmd - misal 'move_right()'
 * @returns {{x:number,y:number}|null} null jika perintah tidak dikenali
 */
export function computeNextPosition(cmd) {
    const delta = MOVE_DELTAS[cmd];
    if (!delta) return null;
    return { x: robotPos.x + delta.dx, y: robotPos.y + delta.dy };
}

/**
 * Memindahkan robot ke posisi baru (setelah validasi collision dilakukan
 * oleh modul collision.js).
 * @param {{x:number,y:number}} pos
 */
export function moveRobotTo(pos) {
    robotPos = { x: pos.x, y: pos.y };
}
