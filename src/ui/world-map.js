/**
 * src/ui/world-map.js
 * Merender keseluruhan komponen World Map yang bisa di-scroll dan
 * menyambungkan tombol-tombol level ke navigasi gameplay.
 */
import { qs } from '../utils/helper.js';
import { LevelService } from '../services/level.service.js';
import { ProgressService } from '../services/progress.service.js';
import { createLevelNode } from './level-node.js';
import { showScreen } from './navigation.js';

let svgsCreated = false;

export async function renderWorldMap(onSelectLevel) {
    const container = qs('worldMapContent');
    if (!container) return;

    container.innerHTML = '';
    const levels = await LevelService.getLevels();
    const progress = await ProgressService.getProgress();
    const unlockedLevel = progress.unlockedLevel;

    // Map properties
    const totalHeight = 150 + (levels.length * 130);
    container.style.height = `${totalHeight}px`;

    // 1. Draw SVG Path connecting all nodes
    const svgLayer = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svgLayer.setAttribute('class', 'map-path-layer');
    svgLayer.setAttribute('width', '100%');
    svgLayer.setAttribute('height', `${totalHeight}px`);

    let pathD = '';
    // Calculate coordinates for the path
    for (let i = 0; i < levels.length; i++) {
        const bottomPos = 50 + (i * 130);
        // Convert bottom positioning used in CSS to top positioning for SVG
        const y = totalHeight - bottomPos - 35; // 35 is roughly button's center half-height

        const wave = Math.sin(i * 0.8) * 35;
        const leftPercent = 50 + wave;

        // Use a 1000px coordinate system for width so percentages translate cleanly via preserving aspect ratios or standard width tracking
        // Wait, it's easier to use percentage strings directly in SVG limits if possible, or just generate responsive SVG coords.
        // But since width is 100%, we can just use 100 viewBox and % X coordinates.
    }

    // Instead of precise SVG parsing which resists percentage layouts gracefully, 
    // we use a simple dashed SVG path that uses relative coordinates:
    const svgPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    svgPath.setAttribute('class', 'map-dashed-path');
    let pathString = '';

    levels.forEach((_, i) => {
        const y = totalHeight - (50 + (i * 130)) - 32;
        const xOffset = Math.sin(i * 0.8) * 35;
        // x is between 15% and 85%
        const x = 50 + xOffset;

        if (i === 0) {
            pathString += `M ${x} ${y} `;
        } else {
            // Cubic bezier curve for smoothness
            const prevY = totalHeight - (50 + ((i - 1) * 130)) - 32;
            const prevXOffset = Math.sin((i - 1) * 0.8) * 35;
            const prevX = 50 + prevXOffset;

            const cp1x = prevX;
            const cp1y = y + 65;
            const cp2x = x;
            const cp2y = prevY - 65;

            pathString += `C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y} `;
        }
    });

    // To use percentages in SVG coordinates cleanly across responsive resize:
    svgLayer.setAttribute('viewBox', `0 0 100 ${totalHeight}`);
    svgLayer.setAttribute('preserveAspectRatio', 'none');
    svgPath.setAttribute('d', pathString);
    svgLayer.appendChild(svgPath);
    container.appendChild(svgLayer);

    // 2. Draw Nodes
    levels.forEach((level, i) => {
        const nodeEl = createLevelNode(level, i, unlockedLevel, onSelectLevel);
        container.appendChild(nodeEl);
    });

    // Auto-scroll to current active level (with a small delay for DOM to paint)
    setTimeout(() => {
        const mapScrollBox = qs('screen-world-map');
        if (mapScrollBox) {
            // Unlocked level target bottom
            const targetBottom = 50 + (unlockedLevel * 130);
            const targetTop = totalHeight - targetBottom;
            const viewportHalf = window.innerHeight / 2;

            mapScrollBox.scrollTo({
                top: Math.max(0, targetTop - viewportHalf),
                behavior: 'smooth'
            });
        }
    }, 100);
}
