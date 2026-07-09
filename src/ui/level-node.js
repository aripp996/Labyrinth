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
    // Add 2 to 4 small visual elements around the node to make it lively but not overcrowded.
    const decorCount = (index % 3) + 2;
    const icons = [
        '🌳', '🌲', '🪨', '🍄', '🌼', '🪵', '🚩', // original
        '☁️', '🌸', '🚧', '🪧', '🦋', '✨', '🌻', '🌵' // new additions
    ];

    for (let i = 0; i < decorCount; i++) {
        const decor = document.createElement('div');

        // Let's add slight animations based on icon type (e.g. butterflies float)
        const iconIndex = (index * 7 + i * 5) % icons.length;
        const iconStr = icons[iconIndex];

        decor.className = 'map-decor';
        if (iconStr === '🦋' || iconStr === '☁️' || iconStr === '✨') {
            decor.classList.add('map-decor-float');
        }

        decor.innerText = iconStr;

        // Randomly scatter around the button, avoiding direct overlap
        // We push X wider out (-100 to -50 OR 50 to 100)
        let xOffset = 50 + (index * 13 + i * 29) % 60;
        if (i % 2 === 0) xOffset = -xOffset;

        // Y offset ranges (-40 to 40)
        const yOffset = -40 + ((index * 11 + i * 17) % 80);

        decor.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        // Grayscale out if it's locked area
        decor.style.filter = isUnlocked ? 'none' : 'grayscale(0.8) opacity(0.5)';

        // Random slight scale for organic look
        const scale = 0.8 + ((index + i) % 5) * 0.1;
        decor.style.transform += ` scale(${scale})`;

        container.appendChild(decor);
    }
}
