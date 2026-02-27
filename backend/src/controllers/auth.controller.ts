import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../server';

const ADMIN_EMAIL = 'admin@zayno.com';

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password, name, role } = req.body;

        // Block registration of the reserved admin email
        if (email?.toLowerCase() === ADMIN_EMAIL) {
            res.status(403).json({ error: 'This email address is reserved.' });
            return;
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            res.status(400).json({ error: 'User already exists' });
            return;
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Map frontend role selection to DB enum
        const dbRole = role === 'WHOLESALE' ? 'WHOLESALE' : 'RETAIL';

        // Create user
        const newUser = await prisma.user.create({
            data: { email, passwordHash, name, role: dbRole as any },
        });

        // Generate JWT
        const token = jwt.sign(
            { id: newUser.id, role: newUser.role },
            process.env.JWT_SECRET || 'fallback_secret',
            { expiresIn: '7d' }
        );

        res.status(201).json({
            token,
            user: { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            res.status(400).json({ error: 'Invalid email or password' });
            return;
        }

        // Verify password via bcrypt — admin password is hashed in DB just like any user
        const validPassword = await bcrypt.compare(password, user.passwordHash);
        if (!validPassword) {
            res.status(400).json({ error: 'Invalid email or password' });
            return;
        }

        // One-time role correction: if admin email somehow has the wrong role, fix it here
        // This only writes to DB when the role is wrong — not on every login
        let finalRole = user.role;
        if (user.email === ADMIN_EMAIL && user.role !== 'ADMIN') {
            await (prisma.user.update as any)({
                where: { id: user.id },
                data: { role: 'ADMIN' },
            });
            finalRole = 'ADMIN';
        }

        // Generate JWT with the correct role
        const token = jwt.sign(
            { id: user.id, role: finalRole },
            process.env.JWT_SECRET || 'fallback_secret',
            { expiresIn: '7d' }
        );

        res.status(200).json({
            token,
            user: { id: user.id, email: user.email, name: user.name, role: finalRole },
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
