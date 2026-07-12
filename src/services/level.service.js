/* ========================================================================= */
/* SERVICES / LEVEL.SERVICE.JS                                               */
/* Abstraction Layer untuk Level Data.                                       */
/* ========================================================================= */

let levelsCache = [];

export const LevelService = {
    /**
     * @returns {Promise<Array>}
     */
    async fetchLevels() {
        // Stubbed to avoid mass downloading levels at startup
        return this.getLevels();
    },

    /**
     * @returns {Promise<Array>}
     */
    async getLevels() {
        // Return thin references for UI population
        return Array.from({ length: 20 }, (_, i) => ({ level: i + 1 }));
    },

    /**
     * @param {number} index 
     * @returns {Promise<Object>}
     */
    async getLevelById(index) {
        // Retrieve cached JSON to avoid repeated network requests
        if (levelsCache[index]) return levelsCache[index];

        const fileIndex = index < 5 ? index + 1 : 5;
        const res = await fetch(`/levels/level${fileIndex}.json`);
        const json = await res.json();

        const levelData = JSON.parse(JSON.stringify(json));
        levelData.level = index + 1;

        levelsCache[index] = levelData;
        return levelData;
    },

    /**
     * @returns {Promise<number>}
     */
    async getLevelCount() {
        return 20;
    }
};
