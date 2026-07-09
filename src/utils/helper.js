/* ========================================================================= */
/* UTILS / HELPER.JS                                                        */
/* Kumpulan fungsi bantu generik yang dipakai lintas modul.                 */
/* ========================================================================= */

/**
 * Shortcut untuk document.getElementById.
 * @param {string} id
 * @returns {HTMLElement|null}
 */
export function qs(id) {
    return document.getElementById(id);
}

/**
 * Delay berbasis Promise, dipakai untuk animasi step-by-step eksekusi kode.
 * @param {number} ms - Durasi delay dalam milidetik.
 * @returns {Promise<void>}
 */
export function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Membersihkan & memecah kode dari editor menjadi array baris perintah,
 * membuang baris kosong dan komentar (diawali '#').
 * @param {string} codeText
 * @returns {string[]}
 */
export function parseCodeLines(codeText) {
    return codeText
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line !== '' && !line.startsWith('#'));
}
