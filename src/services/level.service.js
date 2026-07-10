/* ========================================================================= */
/* SERVICES / LEVEL.SERVICE.JS                                               */
/* Abstraction Layer untuk Level Data.                                       */
/* Di v3, modul ini akan melakukan fetch level dari REST API.                */
/* ========================================================================= */

const LEVEL_FILES = [
    '/levels/level1.json',
    '/levels/level2.json',
    '/levels/level3.json',
    '/levels/level4.json',
    '/levels/level5.json'
];

let levelsCache = [];

export const LevelService = {
    /**
     * @returns {Promise<Array>}
     */
    async fetchLevels() {
        if (levelsCache.length > 0) return levelsCache;

        const responses = await Promise.all(LEVEL_FILES.map((path) => fetch(path)));
        const fetchedLevels = await Promise.all(responses.map((res) => res.json()));

        levelsCache = [...fetchedLevels];
        const templateLevel = levelsCache[levelsCache.length - 1];

        for (let i = levelsCache.length; i < 20; i++) {
            const generatedLevel = JSON.parse(JSON.stringify(templateLevel));
            generatedLevel.level = i + 1;
            levelsCache.push(generatedLevel);
        }

        return levelsCache;
    },

    /**
     * @returns {Promise<Array>}
     */
    async getLevels() {
        if (levelsCache.length === 0) {
            await this.fetchLevels();
        }
        return levelsCache;
    },

    /**
     * @param {number} index 
     * @returns {Promise<Object>}
     */
    async getLevelById(index) {
        if (levelsCache.length === 0) {
            await this.fetchLevels();
        }
        return levelsCache[index];
    },

    /**
     * @returns {Promise<number>}
     */
    async getLevelCount() {
        if (levelsCache.length === 0) {
            await this.fetchLevels();
        }
        return levelsCache.length;
    }
};
