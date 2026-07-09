/**
 * src/ui/level-node.js
 * Bertanggung jawab merender satu node/tombol level pada World Map.
 */

export function createLevelNode(levelData, index, unlockedLevel, onClick) {
    const isUnlocked = index <= unlockedLevel;
    const isCompleted = index < unlockedLevel;
    const isCurrent = index === unlockedLevel;

    const nodeContainer = document.createElement('div');
    nodeContainer.className = 'level-node-container';

    // Position mathematically (alternating left/right forming a zigzag curve)
    // 0 is bottom, going upwards, so index 0 has bottom 50px, index 1 has bottom 180px...
    const bottomPos = 50 + (index * 130);
    const wave = Math.sin(index * 0.8) * 35; // 35% horizontal variance
    const leftPos = 50 + wave;

    nodeContainer.style.bottom = `${bottomPos}px`;
    nodeContainer.style.left = `${leftPos}%`;

    const button = document.createElement('button');
    button.className = `level-node-btn ${isUnlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''} ${isCompleted ? 'completed' : ''}`;

    if (isUnlocked) {
        button.onclick = () => onClick(index);
    } else {
        button.disabled = true;
    }

    // Inside the button
    const numberText = document.createElement('span');
    numberText.className = 'level-node-number';
    numberText.innerText = levelData.level;

    if (!isUnlocked) {
        button.innerHTML = '<i class="fa-solid fa-lock text-slate-500"></i>';
    } else if (isCompleted) {
        button.innerHTML = '<i class="fa-solid fa-star text-yellow-300"></i>';
    } else {
        button.appendChild(numberText);
    }

    nodeContainer.appendChild(button);

    // Decorate randomly around the node
    addDecorations(nodeContainer, isUnlocked, index);

    return nodeContainer;
}

function addDecorations(container, isUnlocked, index) {
    // Add 1 or 2 small visual elements around the node
    const decorCount = (index % 3) + 1;
    const icons = ['🌳', '🌲', '🪨', '🍄', '🌼', '🪵', '🚩'];

    for (let i = 0; i < decorCount; i++) {
        const decor = document.createElement('div');
        decor.className = 'map-decor';

        // Random consistent pick based on index
        const iconIndex = (index * 7 + i * 3) % icons.length;
        decor.innerText = icons[iconIndex];

        // Randomly scatter around the button (-60px to 60px)
        const xOffset = ((i % 2 === 0 ? -1 : 1) * (40 + (index % 30)));
        const yOffset = ((index + i) % 2 === 0 ? -20 : 20);

        decor.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        // Grayscale out if it's locked area
        decor.style.filter = isUnlocked ? 'none' : 'grayscale(0.8) opacity(0.6)';
        container.appendChild(decor);
    }
}
