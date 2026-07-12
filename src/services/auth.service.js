/* ========================================================================= */
/* SERVICES / AUTH.SERVICE.JS                                                */
/* ========================================================================= */
import {
    getUsers,
    saveUsers,
    findUserByUsername,
    findUserByEmail,
    addUser
} from '../storage/storage.js';
import { isBackendAvailable } from '../utils/api.js';

let currentUser = null;
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/api/auth`;

export const AuthService = {
    async login(username, password) {
        try {
            if (!(await isBackendAvailable())) throw new Error('Offline mode');

            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            if (!res.ok) throw new Error('API Login failed');

            const data = await res.json();
            currentUser = data.user;
            localStorage.setItem('accessToken', data.accessToken);
            return currentUser;
        } catch (error) {
            console.warn('API error, falling back to localStorage for login');
            const user = findUserByUsername(username);
            if (!user) throw new Error('Username tidak ditemukan.');
            if (user.password !== password) throw new Error('Password salah.');
            currentUser = { username: user.username, email: user.email };
            return currentUser;
        }
    },

    async register(username, email, password) {
        try {
            if (!(await isBackendAvailable())) throw new Error('Offline mode');

            const res = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });

            if (!res.ok) throw new Error('API Register failed');

            const data = await res.json();
            currentUser = data.user;
            localStorage.setItem('accessToken', data.accessToken);
            return data.user;
        } catch (error) {
            console.warn('API error, falling back to localStorage for register');
            if (findUserByUsername(username)) throw new Error('Username sudah digunakan.');
            if (findUserByEmail(email)) throw new Error('Email sudah digunakan.');
            addUser({ username, email, password });
            return { username, email };
        }
    },

    async logout() {
        try {
            if (await isBackendAvailable()) {
                await fetch(`${API_URL}/logout`, { method: 'POST' });
            }
        } catch (error) {
            console.warn('API error on logout, clearing locally anyway');
        }
        localStorage.removeItem('accessToken');
        localStorage.removeItem('unlockedLevel');
        localStorage.removeItem('lastLevel');
        currentUser = null;
    },

    getCurrentUser() {
        return currentUser;
    }
};
