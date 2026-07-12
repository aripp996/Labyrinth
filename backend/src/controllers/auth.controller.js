import jwt from 'jsonwebtoken';
import { AuthService } from '../services/auth.service.js';

/* 
 * Generates an Access Token and a Refresh Token to satisfy the 
 * "Refresh-ready architecture" requirement.
 */
const generateTokens = (user) => {
    const accessToken = jwt.sign(
        { id: user.id, username: user.username },
        process.env.JWT_SECRET || 'labyrinth_secret_v3',
        { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
        { id: user.id, username: user.username },
        process.env.JWT_REFRESH_SECRET || 'labyrinth_refresh_secret',
        { expiresIn: '7d' }
    );

    return { accessToken, refreshToken };
};

export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Missing fields' });
        }

        const user = await AuthService.register(username, email, password);
        const { accessToken, refreshToken } = generateTokens(user);

        res.status(201).json({ message: 'User registered successfully', user, accessToken, refreshToken });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: 'Missing credentials' });
        }

        const user = await AuthService.login(username, password);
        const { accessToken, refreshToken } = generateTokens(user);

        res.json({ message: 'Login successful', user, accessToken, refreshToken });
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

export const logout = (req, res) => {
    // In a stateless JWT architecture, the client drops the tokens.
    // Return a solid HTTP 200 to allow clients to resolve logging out on their side safely.
    res.json({ message: 'Logged out successfully' });
};

// Architecture is established for token refreshing
export const refresh = (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) {
        return res.status(400).json({ message: 'Refresh token required' });
    }

    try {
        const secret = process.env.JWT_REFRESH_SECRET || 'labyrinth_refresh_secret';
        const decoded = jwt.verify(refreshToken, secret);

        const accessToken = jwt.sign(
            { id: decoded.id, username: decoded.username },
            process.env.JWT_SECRET || 'labyrinth_secret_v3',
            { expiresIn: '15m' }
        );

        res.json({ accessToken });
    } catch (error) {
        res.status(403).json({ message: 'Invalid refresh token' });
    }
};
