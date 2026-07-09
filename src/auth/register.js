/* ========================================================================= */
/* AUTH / REGISTER.JS                                                       */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { findUserByUsername, findUserByEmail, addUser } from '../storage/storage.js';

/**
 * Menginisialisasi form register: toggle password, validasi, & submit handler.
 * @param {Object} callbacks
 * @param {Function} callbacks.onRegisterSuccess - dipanggil setelah akun berhasil dibuat.
 */
export function initRegister({ onRegisterSuccess }) {
    const registerForm = qs('registerForm');
    const regPassword = qs('regPassword');
    const toggleRegisterPassword = qs('toggleRegisterPassword');
    const registerEyeIcon = qs('registerEyeIcon');

    toggleRegisterPassword.addEventListener('click', () => {
        const isHidden = regPassword.type === 'password';
        regPassword.type = isHidden ? 'text' : 'password';
        registerEyeIcon.classList.toggle('fa-eye', !isHidden);
        registerEyeIcon.classList.toggle('fa-eye-slash', isHidden);
    });

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = qs('regUsername').value.trim();
        const email = qs('regEmail').value.trim();
        const password = qs('regPassword').value.trim();
        const error = qs('registerError');
        const button = qs('registerButton');

        error.style.color = '#dc2626';

        if (username === '') {
            error.innerHTML = '⚠ Username wajib diisi.';
            return;
        }
        if (username.length < 4) {
            error.innerHTML = '⚠ Username minimal 4 karakter.';
            return;
        }
        if (email === '') {
            error.innerHTML = '⚠ Email wajib diisi.';
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            error.innerHTML = '⚠ Format email tidak valid.';
            return;
        }
        if (password === '') {
            error.innerHTML = '⚠ Password wajib diisi.';
            return;
        }
        if (password.length < 6) {
            error.innerHTML = '⚠ Password minimal 6 karakter.';
            return;
        }

        if (findUserByUsername(username)) {
            error.innerHTML = '⚠ Username sudah digunakan.';
            return;
        }
        if (findUserByEmail(email)) {
            error.innerHTML = '⚠ Email sudah terdaftar.';
            return;
        }

        addUser({ username, email, password });

        error.style.color = '#16a34a';
        error.innerHTML = '✅ Akun berhasil dibuat!<br>Mengalihkan ke halaman login...';

        button.disabled = true;
        button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> MEMBUAT...';

        setTimeout(() => {
            registerForm.reset();
            button.disabled = false;
            button.innerHTML = '<i class="fa-solid fa-user-plus mr-2"></i> BUAT AKUN';
            error.innerHTML = '';

            onRegisterSuccess();
        }, 1500);
    });
}
