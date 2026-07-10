/* ========================================================================= */
/* SERVICES / AUTH.SERVICE.JS                                                */
/* Abstraction Layer for Authentication.                                     */
/* Di v3, modul ini akan memanggil REST API (fetch). Saat ini (v2), masih    */
/* menggunakan storage.js di belakang layar agar aplikasi tidak rusak.       */
/* ========================================================================= */
import {
    getUsers,
    saveUsers,
    findUserByUsername,
    findUserByEmail,
    addUser
} from '../storage/storage.js';

/**
 * Menyimpan data sesi pengguna yang sedang login.
 * Di masa depan, ini bisa berupa JWT token.
 */
let currentUser = null;

export const AuthService = {
    /**
     * @param {string} username 
     * @param {string} password 
     * @returns {Promise<Object>} user data if successful
     */
    async login(username, password) {
        const user = findUserByUsername(username);
        if (!user) {
            throw new Error('Username tidak ditemukan.');
        }
        if (user.password !== password) {
            throw new Error('Password salah.');
        }
        currentUser = { username: user.username, email: user.email };
        return currentUser;
    },

    /**
     * @param {string} username 
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise<Object>} new user data if successful
     */
    async register(username, email, password) {
        if (findUserByUsername(username)) {
            throw new Error('Username sudah digunakan.');
        }
        if (findUserByEmail(email)) {
            throw new Error('Email sudah digunakan.');
        }
        addUser({ username, email, password });
        return { username, email };
    },

    /**
     * @returns {Promise<void>}
     */
    async logout() {
        currentUser = null;
    },

    /**
     * @returns {Object|null}
     */
    getCurrentUser() {
        return currentUser;
    }
};
