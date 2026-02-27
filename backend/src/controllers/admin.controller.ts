import { Response } from 'express';
import { prisma } from '../server';
import { AuthRequest } from '../middleware/auth.middleware';

// ─── Logging helper ─────────────────────────────────────────────────────────
// Called from within controllers — never from frontend
async function log(opts: {
    userId: string;
    type: 'USER' | 'ADMIN';
    action: string;
    metadata?: Record<string, unknown>;
    adminId?: string;
}) {
    try {
        await (prisma.activityLog as any).create({
            data: {
                userId: opts.userId,
                adminId: opts.adminId ?? null,
                type: opts.type,
                action: opts.action,
                metadata: opts.metadata ?? null,
            },
        });
    } catch (e) {
        // Log errors are non-fatal — never crash a request due to a log write failure
        console.error('[LOG ERROR]', e);
    }
}

// ─── GET /api/admin/dashboard-stats ─────────────────────────────────────────
export const getDashboardStats = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const [totalUsers, totalOrders, pendingOrders, verifyingOrders, verifiedCompanies, underReviewUsers, totalLogs] =
            await Promise.all([
                (prisma.user as any).count({ where: { role: { not: 'ADMIN' } } }),
                prisma.order.count(),
                prisma.order.count({ where: { status: 'PENDING' } }),
                prisma.order.count({ where: { status: 'VERIFYING' } }),
                (prisma.user as any).count({ where: { verificationStatus: 'VERIFIED' } }),
                (prisma.user as any).count({ where: { verificationStatus: 'UNDER_REVIEW' } }),
                (prisma.activityLog as any).count(),
            ]);

        res.status(200).json({ totalUsers, totalOrders, pendingOrders, verifyingOrders, verifiedCompanies, underReviewUsers, totalLogs });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// ─── GET /api/admin/users?q=&filter= ────────────────────────────────────────
export const getAllUsers = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const q = (req.query['q'] as string | undefined)?.toLowerCase() ?? '';
        const filter = (req.query['filter'] as string | undefined) ?? 'ALL';

        const where: any = { role: { not: 'ADMIN' } };

        if (filter === 'VERIFIED') where.verificationStatus = 'VERIFIED';
        else if (filter === 'UNDER_REVIEW') where.verificationStatus = 'UNDER_REVIEW';
        else if (filter === 'RETAIL') where.role = 'RETAIL';
        else if (filter === 'WHOLESALE') where.role = 'WHOLESALE';

        const users = await (prisma.user as any).findMany({
            where,
            select: {
                id: true, name: true, email: true, role: true,
                phone: true, country: true, companyName: true, businessType: true,
                registrationNumber: true, taxId: true, address: true, city: true,
                state: true, website: true, companyRole: true,
                verificationStatus: true, verificationNote: true, createdAt: true,
            },
            orderBy: { createdAt: 'desc' },
        });

        const filtered = q
            ? users.filter((u: any) =>
                u.name?.toLowerCase().includes(q) ||
                u.email?.toLowerCase().includes(q) ||
                u.companyName?.toLowerCase().includes(q)
            )
            : users;

        res.status(200).json({ users: filtered });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// ─── GET /api/admin/user/:id ─────────────────────────────────────────────────
export const getUserDetail = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const id = req.params['id'] as string;

        const user = await (prisma.user as any).findUnique({
            where: { id },
            select: {
                id: true, name: true, email: true, role: true,
                phone: true, country: true, companyRole: true,
                companyName: true, registrationNumber: true, taxId: true,
                address: true, city: true, state: true, website: true, businessType: true,
                verificationStatus: true, verificationNote: true, createdAt: true,
                orders: {
                    orderBy: { createdAt: 'desc' },
                    take: 10,
                    select: { id: true, totalAmount: true, orderType: true, status: true, productName: true, createdAt: true },
                },
            },
        });

        if (!user) { res.status(404).json({ error: 'User not found.' }); return; }

        const logCount = await (prisma.activityLog as any).count({ where: { userId: id } });

        res.status(200).json({ user: { ...user, logCount } });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// ─── GET /api/admin/user/:id/activity ────────────────────────────────────────
export const getUserActivity = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const id = req.params['id'] as string;

        const logs = await (prisma.activityLog as any).findMany({
            where: { userId: id },
            include: {
                admin: { select: { id: true, name: true, email: true } },
            },
            orderBy: { createdAt: 'desc' },
            take: 100,
        });

        res.status(200).json({ logs });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// ─── GET /api/admin/orders ───────────────────────────────────────────────────
export const getAllOrders = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const orders = await prisma.order.findMany({
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
        res.status(200).json({ orders });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// ─── POST /api/admin/order ───────────────────────────────────────────────────
export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const adminId = req.user!.id;
        const {
            userId, orderType, productName, totalAmount,
            paymentMethod, notes, status,
        } = req.body as {
            userId: string; orderType: string; productName: string;
            totalAmount: number; paymentMethod?: string; notes?: string; status?: string;
        };

        if (!userId || !orderType || !productName || !totalAmount) {
            res.status(400).json({ error: 'userId, orderType, productName, and totalAmount are required.' });
            return;
        }

        const order = await (prisma.order as any).create({
            data: {
                userId,
                orderType,
                productName: productName.trim(),
                totalAmount: Number(totalAmount),
                paymentMethod: paymentMethod ?? 'ADMIN_MANUAL',
                status: status ?? 'PENDING',
                notes: notes?.trim() ?? null,
                createdByAdminId: adminId,
            },
        });

        // Admin log — includes who created it and for whom
        await log({
            userId,
            adminId,
            type: 'ADMIN',
            action: 'ORDER_CREATED',
            metadata: { orderId: order.id, productName, totalAmount, orderType, createdByAdminId: adminId },
        });

        res.status(201).json({ message: 'Order created successfully.', order });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// ─── PATCH /api/admin/order/:id/status ───────────────────────────────────────
export const updateOrderStatus = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const adminId = req.user!.id;
        const id = req.params['id'] as string;
        const { status } = req.body as { status: string };

        const allowed = ['PENDING', 'VERIFYING', 'PAID', 'SHIPPED', 'CANCELLED'];
        if (!allowed.includes(status)) {
            res.status(400).json({ error: `Invalid status. Allowed: ${allowed.join(', ')}` });
            return;
        }

        const existing = await (prisma.order as any).findUnique({ where: { id }, select: { id: true, userId: true, status: true } });
        if (!existing) { res.status(404).json({ error: 'Order not found.' }); return; }

        const updated = await (prisma.order.update as any)({
            where: { id },
            data: { status },
            select: { id: true, status: true, updatedAt: true, userId: true },
        });

        await log({
            userId: updated.userId,
            adminId,
            type: 'ADMIN',
            action: 'ORDER_STATUS_CHANGED',
            metadata: { orderId: id, oldStatus: existing.status, newStatus: status },
        });

        res.status(200).json({ message: `Order status updated to ${status}.`, order: updated });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// ─── PATCH /api/admin/user/:id/verify ────────────────────────────────────────
export const verifyUser = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const adminId = req.user!.id;
        const id = req.params['id'] as string;
        const { status, note } = req.body as { status: string; note?: string };

        const allowed = ['VERIFIED', 'REJECTED', 'UNDER_REVIEW', 'PENDING'];
        if (!allowed.includes(status)) {
            res.status(400).json({ error: `Invalid status. Use: ${allowed.join(', ')}` });
            return;
        }

        const updated = await (prisma.user.update as any)({
            where: { id },
            data: { verificationStatus: status, verificationNote: note?.trim() || null },
            select: { id: true, email: true, name: true, verificationStatus: true, verificationNote: true },
        });

        await log({
            userId: id,
            adminId,
            type: 'ADMIN',
            action: status === 'VERIFIED' ? 'USER_VERIFIED' : status === 'REJECTED' ? 'USER_REJECTED' : 'VERIFICATION_STATUS_CHANGED',
            metadata: { status, note: note?.trim() ?? null, adminId },
        });

        res.status(200).json({ message: `User verification status set to ${status}.`, user: updated });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// ─── GET /api/admin/logs?type=ADMIN|USER&userId=&q=&from=&to= ────────────────
export const getLogs = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const type = req.query['type'] as string | undefined;
        const userId = req.query['userId'] as string | undefined;
        const q = ((req.query['q'] as string | undefined) ?? '').toLowerCase();
        const from = req.query['from'] as string | undefined;
        const to = req.query['to'] as string | undefined;

        const where: any = {};
        if (type === 'ADMIN' || type === 'USER') where.type = type;
        if (userId) where.userId = userId;
        if (q) where.action = { contains: q, mode: 'insensitive' };
        if (from || to) {
            where.createdAt = {};
            if (from) where.createdAt.gte = new Date(from);
            if (to) where.createdAt.lte = new Date(to);
        }

        const logs = await (prisma.activityLog as any).findMany({
            where,
            include: {
                user: { select: { id: true, name: true, email: true } },
                admin: { select: { id: true, name: true, email: true } },
            },
            orderBy: { createdAt: 'desc' },
            take: 200,
        });

        res.status(200).json({ logs });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
