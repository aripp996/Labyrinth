/* ========================================================================= */
/* STORAGE / STORAGE.JS                                                     */
/* Satu-satunya modul yang boleh menyentuh localStorage secara langsung.    */
/* Modul lain wajib lewat fungsi-fungsi ini agar key & format konsisten.    */
/* ========================================================================= */

const KEYS = {
    USERS: 'users',
    UNLOCKED_LEVEL: 'unlockedLevel',
    LAST_LEVEL: 'lastLevel',
    PREF_CHEAT_SHEET: 'pref_cheat_sheet',
    PREF_SOUND: 'pref_sound',
    PREF_HINTS: 'pref_hints'
};

/* ---------------------------- USERS ---------------------------- */

export function getUsers() {
    return JSON.parse(localStorage.getItem(KEYS.USERS)) || [];
}

export function saveUsers(users) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

export function findUserByUsername(username) {
    return getUsers().find((user) => user.username === username);
}

export function findUserByEmail(email) {
    return getUsers().find((user) => user.email === email);
}

export function addUser({ username, email, password }) {
    const users = getUsers();
    users.push({ username, email, password });
    saveUsers(users);
}

/* ------------------------- UNLOCKED LEVEL ------------------------ */

export function getUnlockedLevel() {
    return Number(localStorage.getItem(KEYS.UNLOCKED_LEVEL)) || 0;
}

export function setUnlockedLevel(index) {
    localStorage.setItem(KEYS.UNLOCKED_LEVEL, index);
}

/* ---------------------------- PREFERENCES -------------------------- */
// Default to true for most features unless explicitly set to 'false'
export function getPref(key) {
    const val = localStorage.getItem(key);
    return val !== 'false';
}

export function setPref(key, booleanValue) {
    localStorage.setItem(key, booleanValue ? 'true' : 'false');
}

export function getPreferences() {
    return {
        cheatSheet: getPref(KEYS.PREF_CHEAT_SHEET),
        sound: getPref(KEYS.PREF_SOUND),
        hints: getPref(KEYS.PREF_HINTS)
    };
}

export { KEYS as StorageKeys };

/* --------------------------- LAST LEVEL ---------------------------- */

export function getLastLevel() {
    return Number(localStorage.getItem(KEYS.LAST_LEVEL)) || 0;
}

export function setLastLevel(index) {
    localStorage.setItem(KEYS.LAST_LEVEL, index);
}
