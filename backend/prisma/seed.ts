/**
 * Seed Script — Run once to create the admin account.
 * Usage: npx ts-node prisma/seed.ts
 *
 * NEVER store plain-text admin credentials in production.
 * Password is hashed via bcrypt before being stored.
 */

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const ADMIN_EMAIL = 'admin@zayno.com';
const ADMIN_PASSWORD = 'Admin@123';
const ADMIN_NAME = 'Zayno Admin';

async function main() {
    console.log('🌱 Seeding admin account...');

    const existing = await prisma.user.findUnique({ where: { email: ADMIN_EMAIL } });

    if (existing) {
        // Only fix the role if it somehow got downgraded — no unnecessary write otherwise
        if (existing.role !== 'ADMIN') {
            await prisma.user.update({
                where: { email: ADMIN_EMAIL },
                data: { role: 'ADMIN' },
            });
            console.log('✅ Admin role corrected.');
        } else {
            console.log('✅ Admin account already exists. Nothing to do.');
        }
        return;
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, salt);

    await prisma.user.create({
        data: {
            email: ADMIN_EMAIL,
            passwordHash,
            name: ADMIN_NAME,
            role: 'ADMIN',
        },
    });

    console.log('✅ Admin account created: admin@zayno.com');
}

main()
    .catch(e => { console.error('❌ Seed failed:', e); process.exit(1); })
    .finally(() => prisma.$disconnect());
