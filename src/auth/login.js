/* ========================================================================= */
/* AUTH / LOGIN.JS                                                          */
/* ========================================================================= */
import { qs } from '../utils/helper.js';
import { AuthService } from '../services/auth.service.js';

/**
 * Menginisialisasi form login: toggle password & submit handler.
 * @param {Object} callbacks
 * @param {Function} callbacks.onLoginSuccess - dipanggil saat login berhasil.
 */
export function initLogin({ onLoginSuccess }) {
    const passwordInput = qs('password');
    const togglePassword = qs('togglePassword');
    const eyeIcon = qs('eyeIcon');
    const loginForm = qs('loginForm');

    togglePassword.addEventListener('click', () => {
        const isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        eyeIcon.classList.toggle('fa-eye', !isHidden);
        eyeIcon.classList.toggle('fa-eye-slash', isHidden);
    });

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const username = qs('username').value.trim();
        const password = qs('password').value.trim();
        const error = qs('error');
        const button = qs('loginButton');

        error.style.color = '#dc2626';

        if (username === '') {
            error.innerHTML = '⚠ Username wajib diisi.';
            return;
        }
        if (password === '') {
            error.innerHTML = '⚠ Password wajib diisi.';
            return;
        }


        try {
            const user = await AuthService.login(username, password);

            error.style.color = '#16a34a';
            error.innerHTML = `✅ Selamat datang, ${user.username}!`;
            button.disabled = true;
            button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> MEMASUKI GAME...';

            setTimeout(() => {
                loginForm.reset();
                button.disabled = false;
                button.innerHTML = '<i class="fa-solid fa-right-to-bracket mr-2"></i> MASUK';
                error.innerHTML = '';

                onLoginSuccess();
            }, 1500);
        } catch (err) {
            error.innerHTML = `⚠ ${err.message}`;
        }
    });
}
