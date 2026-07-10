/* ========================================================================= */
/* UI / LEVEL-LIST.JS                                                       */
/* Menangani rendering daftar level di Menu Utama (Pilih Level).            */
/* ========================================================================= */
import { qs } from '../utils/helper.js';

/**
 * Merender daftar tombol level di halaman "PILIH LEVEL".
 * @param {Array} levels - Array data level.
 * @param {number} unlockedLevel - Batas level maksimum yang bisa dimainkan.
 * @param {Function} onSelectLevel - Handler ketika tombol level diklik.
 */
export function renderLevelList(levels, unlockedLevel, onSelectLevel) {
    const list = qs('levelList');
    if (!list) return;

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

/**
 * Memperbarui teks level pada badge header
 * @param {number|string} currentLevel
 * @param {number} totalLevels
 */
export function updateLevelBadge(currentLevel, totalLevels) {
    const badge = qs('levelBadge');
    if (badge) {
        badge.innerText = `LEVEL ${currentLevel} / ${totalLevels}`;
    }
}
