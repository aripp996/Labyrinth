/* ========================================================================= */
/* GAME / ROBOT.JS                                                          */
/* Modul murni yang menyimpan tabel pergerakan & fungsi hitung koordinat.   */
/* Tidak menyimpan state (robotPos disimpan di game-state.service).         */
/* ========================================================================= */

export const MOVE_DELTAS = {
    'move_right()': { dx: 1, dy: 0 },
    'move_left()': { dx: -1, dy: 0 },
    'move_down()': { dx: 0, dy: 1 },
    'move_up()': { dx: 0, dy: -1 }
};

/**
 * Menghitung posisi baru berdasarkan perintah kode, tanpa memindahkan robot.
 * @param {string} cmd - misal 'move_right()'
 * @param {{x:number,y:number}} currentPos - koordinat saat ini
 * @returns {{x:number,y:number}|null} null jika perintah tidak dikenali
 */
export function computeNextPosition(cmd, currentPos) {
    const delta = MOVE_DELTAS[cmd];
    if (!delta) return null;
    return { x: currentPos.x + delta.dx, y: currentPos.y + delta.dy };
}

