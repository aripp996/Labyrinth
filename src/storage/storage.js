/* ========================================================================= */
/* STORAGE / STORAGE.JS                                                     */
/* Satu-satunya modul yang boleh menyentuh localStorage secara langsung.    */
/* Modul lain wajib lewat fungsi-fungsi ini agar key & format konsisten.    */
/* ========================================================================= */

const KEYS = {
    USERS: 'users',
    UNLOCKED_LEVEL: 'unlockedLevel',
    LANGUAGE: 'language',
    LAST_LEVEL: 'lastLevel'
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

/* ---------------------------- LANGUAGE ---------------------------- */

export function getLanguage() {
    return localStorage.getItem(KEYS.LANGUAGE);
}

export function setLanguage(language) {
    localStorage.setItem(KEYS.LANGUAGE, language);
}

/* --------------------------- LAST LEVEL ---------------------------- */

export function getLastLevel() {
    return Number(localStorage.getItem(KEYS.LAST_LEVEL)) || 0;
}

export function setLastLevel(index) {
    localStorage.setItem(KEYS.LAST_LEVEL, index);
}
