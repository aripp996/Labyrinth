import bcrypt from 'bcrypt';
import prisma from '../config/db.js';

export const AuthService = {
    async register(username, email, password) {
        // Check if user already exists
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [{ username }, { email }]
            }
        });

        if (existingUser) {
            throw new Error('Username or email already exists');
        }

        // Hash password with bcrypt
        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        // Create user and smoothly bootstrap their required relational records
        const newUser = await prisma.user.create({
            data: {
                username,
                email,
                passwordHash,
                progress: {
                    create: {
                        unlockedLevel: 0,
                        lastLevel: 0
                    }
                },
                settings: {
                    create: {}
                },
                statistics: {
                    create: {}
                }
            }
        });

        return { id: newUser.id, username: newUser.username, email: newUser.email };
    },

    async login(username, password) {
        // Verify User existence
        const user = await prisma.user.findUnique({
            where: { username }
        });

        if (!user) {
            throw new Error('Invalid credentials');
        }

        // Validate cryptographically with bcrypt
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }

        return { id: user.id, username: user.username, email: user.email };
    }
};
