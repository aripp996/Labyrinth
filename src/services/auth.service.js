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

let currentUser = null;
const API_URL = 'http://localhost:3000/api/auth';

export const AuthService = {
    /**
     * @param {string} username 
     * @param {string} password 
     * @returns {Promise<Object>} user data if successful
     */
    async login(username, password) {
        try {
            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            if (!res.ok) {
                throw new Error('API Login failed');
            }

            const data = await res.json();
            currentUser = data.user;
            localStorage.setItem('accessToken', data.accessToken);
            return currentUser;
        } catch (error) {
            console.warn('API error, falling back to localStorage for login');
            const user = findUserByUsername(username);
            if (!user) {
                throw new Error('Username tidak ditemukan.');
            }
            if (user.password !== password) {
                throw new Error('Password salah.');
            }
            currentUser = { username: user.username, email: user.email };
            return currentUser;
        }
    },

    /**
     * @param {string} username 
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise<Object>} new user data if successful
     */
    async register(username, email, password) {
        try {
            const res = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });

            if (!res.ok) {
                throw new Error('API Register failed');
            }

            const data = await res.json();
            currentUser = data.user;
            localStorage.setItem('accessToken', data.accessToken);
            return data.user;
        } catch (error) {
            console.warn('API error, falling back to localStorage for register');
            if (findUserByUsername(username)) {
                throw new Error('Username sudah digunakan.');
            }
            if (findUserByEmail(email)) {
                throw new Error('Email sudah digunakan.');
            }
            addUser({ username, email, password });
            return { username, email };
        }
    },

    /**
     * @returns {Promise<void>}
     */
    async logout() {
        try {
            await fetch(`${API_URL}/logout`, { method: 'POST' });
        } catch (error) {
            console.warn('API error on logout, clearing locally anyway');
        }
        localStorage.removeItem('accessToken');
        currentUser = null;
    },

    /**
     * @returns {Object|null}
     */
    getCurrentUser() {
        return currentUser;
    }
};
