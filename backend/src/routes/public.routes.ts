import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';

const router = Router();
const prisma = new PrismaClient();

// ─── Public Products Endpoint ─────────────────────────────────────────────
router.get('/products', async (req: Request, res: Response) => {
    try {
        let userRole: string | null = null;
        const authHeader = req.headers['authorization'];

        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            try {
                const verified: any = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
                userRole = verified.role;
            } catch (err) {
                // Invalid token -> treat as public (do nothing, userRole remains null)
            }
        }

        const products = await prisma.product.findMany({
            where: { status: 'ACTIVE' },
            include: {
                category: { select: { name: true, slug: true } },
                weightOptions: true
            },
            orderBy: { createdAt: 'desc' }
        });

        // Map to match the frontend 'Product' shape expected by the UI.
        const mappedProducts = products.map((p: any) => ({
            id: p.id,
            name: p.name,
            type: p.type,
            currency: p.currency,
            category: p.category?.name || 'Uncategorized',
            description: p.description,
            fullDescription: p.fullDescription,
            exportPrice: p.basePrice,
            retailPrice: p.retailPrice || p.basePrice,
            moq: p.moq,
            image: "https://picsum.photos/seed/" + p.id + "/800/800", // placeholder matching previous style
            featured: p.featured,
            status: p.status,
            weightOptions: p.weightOptions || []
        }));

        let international: any[] = [];
        let retail: any[] = [];

        if (userRole === 'RETAIL') {
            retail = mappedProducts.filter((p: any) => p.type === 'RETAIL');
        } else if (userRole === 'WHOLESALE') {
            international = mappedProducts.filter((p: any) => p.type === 'INTERNATIONAL');
        } else {
            // Public (no token) or Admin
            international = mappedProducts.filter((p: any) => p.type === 'INTERNATIONAL');
            retail = mappedProducts.filter((p: any) => p.type === 'RETAIL');
        }

        const categories = await prisma.category.findMany({
            where: { status: 'ACTIVE' },
            orderBy: { name: 'asc' }
        });
        const mappedCategories = categories.map((c: any) => ({
            id: c.id,
            name: c.name,
            image: "https://picsum.photos/seed/" + c.slug + "/800/1000"
        }));

        res.status(200).json({ products: { international, retail }, categories: mappedCategories });
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Server error' });
    }
});

// ─── Single Product Detail ────────────────────────────────────────────────
router.get('/product/:id', async (req: Request, res: Response) => {
    try {
        const productId = req.params.id as string;
        const product: any = await prisma.product.findFirst({
            where: { id: productId, status: 'ACTIVE' },
            include: {
                category: { select: { id: true, name: true, slug: true } },
                weightOptions: { where: { isActive: true } }
            }
        });

        if (!product) {
            res.status(404).json({ error: 'Product not found' });
            return;
        }

        const mapped = {
            id: product.id,
            name: product.name,
            type: product.type,
            currency: product.currency,
            category: product.category?.name || 'Uncategorized',
            categoryId: product.category?.id,
            description: product.description,
            fullDescription: product.fullDescription,
            exportPrice: product.basePrice,
            retailPrice: product.retailPrice || product.basePrice,
            moq: product.moq,
            image: "https://picsum.photos/seed/" + product.id + "/800/800",
            featured: product.featured,
            status: product.status,
            weightOptions: product.weightOptions || []
        };

        // Related products: same type, different ID, max 4
        const related = await prisma.product.findMany({
            where: { status: 'ACTIVE', type: product.type, id: { not: product.id } },
            include: {
                category: { select: { name: true } },
                weightOptions: { where: { isActive: true } }
            },
            take: 4,
            orderBy: { createdAt: 'desc' }
        });

        const mappedRelated = related.map((p: any) => ({
            id: p.id,
            name: p.name,
            type: p.type,
            currency: p.currency,
            category: p.category?.name || 'Uncategorized',
            description: p.description,
            exportPrice: p.basePrice,
            retailPrice: p.retailPrice || p.basePrice,
            moq: p.moq,
            image: "https://picsum.photos/seed/" + p.id + "/800/800",
            featured: p.featured,
            weightOptions: p.weightOptions || []
        }));

        res.status(200).json({ product: mapped, related: mappedRelated });
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Server error' });
    }
});

export default router;
