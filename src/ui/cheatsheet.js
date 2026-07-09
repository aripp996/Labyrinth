/**
 * src/ui/cheatsheet.js
 * Responsible for rendering the Command Cheat Sheet in the game UI.
 */
import { CHEATSHEET_CATEGORIES } from '../game/commands.js';

/**
 * Initializes and renders the Cheat Sheet into a given container.
 * @param {string} containerId - The DOM ID of the container element
 */
export function initCheatSheet(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Reset isi kontainer
    container.innerHTML = '';

    // Buat wrapper utama Cheat Sheet
    const cheatSheetEl = document.createElement('div');
    cheatSheetEl.className = 'cheatsheet-card';

    // Header Cheat Sheet
    const headerEl = document.createElement('div');
    headerEl.className = 'cheatsheet-header';
    headerEl.innerHTML = `
        <i class="fa-solid fa-book-open"></i>
        <span>COMMAND CHEAT SHEET</span>
    `;
    cheatSheetEl.appendChild(headerEl);

    const bodyEl = document.createElement('div');
    bodyEl.className = 'cheatsheet-body';

    // Looping kategori perintah
    CHEATSHEET_CATEGORIES.forEach(category => {
        const categoryHeader = document.createElement('h3');
        categoryHeader.className = 'cheatsheet-category-title';
        categoryHeader.textContent = category.title;
        bodyEl.appendChild(categoryHeader);

        const listEl = document.createElement('div');
        listEl.className = 'cheatsheet-list';

        // Looping item perintah
        category.commands.forEach(cmd => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cheatsheet-item';

            itemEl.innerHTML = `
                <div class="cheatsheet-icon">
                    <i class="fa-solid ${cmd.icon}"></i>
                </div>
                <div class="cheatsheet-content">
                    <div class="cheatsheet-syntax">${cmd.syntax}</div>
                    <div class="cheatsheet-desc">${cmd.description}</div>
                </div>
            `;
            listEl.appendChild(itemEl);
        });

        bodyEl.appendChild(listEl);
    });

    cheatSheetEl.appendChild(bodyEl);
    container.appendChild(cheatSheetEl);
}

/**
 * Menyembunyikan atau menampilkan panel Cheat Sheet di UI.
 * @param {boolean} isVisible 
 */
export function toggleCheatSheetVisibility(isVisible) {
    // The panel container holding both Cheat Sheet and Output console is #rightPanel.
    // However, we just want to hide the Cheat Sheet specifically.
    const cheatSheet = document.getElementById('cheatSheetContainer');
    if (cheatSheet) {
        if (isVisible) {
            cheatSheet.classList.remove('hidden');
        } else {
            cheatSheet.classList.add('hidden');
        }
    }
}
