/**
 * Validation Middleware for Authentication
 * Enforces strict input validation on HTTP level before letting controllers invoke DB calls.
 */

export const validateRegister = (req, res, next) => {
    const { username, email, password } = req.body;

    if (!username || typeof username !== 'string' || username.trim().length < 3) {
        return res.status(400).json({ success: false, message: 'Username must be at least 3 characters long' });
    }

    if (!email || typeof email !== 'string') {
        return res.status(400).json({ success: false, message: 'Email is required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ success: false, message: 'Invalid email format' });
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long' });
    }

    next();
};

export const validateLogin = (req, res, next) => {
    const { username, password } = req.body;

    if (!username || typeof username !== 'string') {
        return res.status(400).json({ success: false, message: 'Username is required' });
    }

    if (!password || typeof password !== 'string') {
        return res.status(400).json({ success: false, message: 'Password is required' });
    }

    next();
};
