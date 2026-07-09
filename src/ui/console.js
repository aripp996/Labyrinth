/* ========================================================================= */
/* UI / CONSOLE.JS                                                          */
/* Log konsol simulasi di panel kanan (bukan console.log browser).         */
/* ========================================================================= */
import { qs } from '../utils/helper.js';

/**
 * Menambahkan satu baris log ke panel konsol.
 * @param {string} text
 * @param {string} className - kelas tambahan: log-active | log-error | log-success
 */
export function logMsg(text, className = 'log-item') {
    const consoleDiv = qs('consoleLog');
    const logEl = document.createElement('div');
    logEl.className = `log-item ${className}`;
    logEl.innerText = text;
    consoleDiv.appendChild(logEl);
    consoleDiv.scrollTop = consoleDiv.scrollHeight;
}

/** Mengosongkan seluruh isi panel konsol. */
export function clearLog() {
    qs('consoleLog').innerHTML = '';
}
