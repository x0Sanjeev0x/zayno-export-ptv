import { Request, Response } from 'express';
import { prisma } from '../server';
import { AuthRequest } from '../middleware/auth.middleware';
import crypto from 'crypto';

// ─── Logging helper ─────────────────────────────────────────────────────────
async function log(opts: {
    userId?: string;
    type: 'USER' | 'ADMIN';
    action: string;
    metadata?: Record<string, unknown>;
    adminId?: string;
}) {
    try {
        await (prisma.activityLog as any).create({
            data: {
                userId: opts.userId ?? "SYSTEM", // Placeholder if no user context
                adminId: opts.adminId ?? null,
                type: opts.type,
                action: opts.action,
                metadata: opts.metadata ?? null,
            },
        });
    } catch (e) {
        console.error('[LOG ERROR]', e);
    }
}

// PIN verification removed — authenticateToken + requireAdmin is sufficient

// ─── Categories CRUD ────────────────────────────────────────────────────────
export const getCategories = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const categories = await prisma.category.findMany({
            orderBy: { name: 'asc' },
            include: { _count: { select: { products: true } } }
        });
        res.status(200).json({ categories });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// Helper for generating safe, unique slugs
async function generateUniqueSlug(name: string): Promise<string> {
    let baseSlug = name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-') // replace non-alphanumeric with hyphen
        .replace(/^-+|-+$/g, '');    // remove leading/trailing hyphens

    if (!baseSlug) baseSlug = "category";

    let slug = baseSlug;
    let exists = await (prisma.category as any).findUnique({ where: { slug } });

    if (exists) {
        const randomString = crypto.randomBytes(3).toString('hex');
        slug = `${baseSlug}-${randomString}`;
    }
    return slug;
}

export const createCategory = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const adminId = req.user!.id;
        const { name, description, status, imageUrl } = req.body;

        if (!name) { res.status(400).json({ error: 'Name is required' }); return; }

        let processedImageUrl = undefined;
        if (imageUrl) {
            try {
                processedImageUrl = processImageUrl(imageUrl);
            } catch (e: any) {
                res.status(400).json({ error: e.message }); return;
            }
        }

        const slug = await generateUniqueSlug(name);

        const category = await prisma.category.create({
            data: { name, slug, description, imageUrl: processedImageUrl, status: status || 'ACTIVE' }
        });

        await log({ adminId, type: 'ADMIN', action: 'CATEGORY_CREATED', metadata: { categoryId: category.id, name } });
        res.status(201).json({ category });
    } catch (error: any) {
        if (error.code === 'P2002') { res.status(400).json({ error: 'Category name already exists' }); return; }
        res.status(500).json({ error: error.message });
    }
};

export const updateCategory = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const adminId = req.user!.id;
        const id = String(req.params['id']);
        const { name, description, status, imageUrl } = req.body;

        let processedImageUrl = undefined;
        if (imageUrl !== undefined) {
            if (imageUrl) {
                try {
                    processedImageUrl = processImageUrl(imageUrl);
                } catch (e: any) {
                    res.status(400).json({ error: e.message }); return;
                }
            } else {
                processedImageUrl = null;
            }
        }

        let slug;
        if (name) {
            const existing = await (prisma.category as any).findUnique({ where: { id } });
            if (existing && existing.name !== name) {
                slug = await generateUniqueSlug(name);
            }
        }

        const category = await (prisma.category as any).update({
            where: { id },
            data: {
                ...(name && { name }),
                ...(slug && { slug }),
                ...(description !== undefined && { description }),
                ...(processedImageUrl !== undefined && { imageUrl: processedImageUrl }),
                ...(status && { status })
            }
        });

        await log({ adminId, type: 'ADMIN', action: 'CATEGORY_UPDATED', metadata: { categoryId: id, updates: req.body } });
        res.status(200).json({ category });
    } catch (error: any) {
        if (error.code === 'P2002') { res.status(400).json({ error: 'Category name already exists' }); return; }
        res.status(500).json({ error: error.message });
    }
};

export const deleteCategory = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const adminId = req.user!.id;
        const id = String(req.params['id']);

        // Check for existing products
        const count = await prisma.product.count({ where: { categoryId: id } });
        if (count > 0) {
            res.status(400).json({ error: `Cannot delete category. It contains ${count} products.` });
            return;
        }

        const category = await prisma.category.delete({ where: { id } });
        await log({ adminId, type: 'ADMIN', action: 'CATEGORY_DELETED', metadata: { categoryId: id, name: category.name } });
        res.status(200).json({ message: 'Category deleted' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// ─── Products CRUD ──────────────────────────────────────────────────────────
export const getProducts = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const products = await prisma.product.findMany({
            include: {
                category: { select: { id: true, name: true } },
                weightOptions: true
            },
            orderBy: { createdAt: 'desc' }
        });
        res.status(200).json({ products });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

function processImageUrl(url: string | undefined): string | undefined {
    if (!url) return undefined;
    if (!url.startsWith('https://')) throw new Error('Invalid Image URL (must be https)');

    if (url.includes('drive.google.com/file/d/')) {
        const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
        if (match && match[1]) {
            return `https://lh3.googleusercontent.com/d/${match[1]}`;
        }
    }
    return url;
}

export const createProduct = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const adminId = req.user!.id;
        const { weightOptions, imageUrl, ...data } = req.body;

        if (!data.name || !data.categoryId || data.basePrice === undefined) {
            res.status(400).json({ error: 'Name, Category, and Base Price are required' }); return;
        }

        let processedImageUrl = undefined;
        if (imageUrl) {
            try {
                processedImageUrl = processImageUrl(imageUrl);
            } catch (e: any) {
                res.status(400).json({ error: e.message }); return;
            }
        }

        const type = data.type || 'RETAIL';
        const currency = type === 'INTERNATIONAL' ? 'USD' : 'INR';

        if (type === 'INTERNATIONAL' && weightOptions && weightOptions.length > 0) {
            res.status(400).json({ error: 'Weight options are not allowed for international products' });
            return;
        }

        if (weightOptions) {
            const hasNegative = weightOptions.some((opt: any) => opt.price !== undefined && opt.price !== null && Number(opt.price) < 0);
            if (hasNegative) {
                res.status(400).json({ error: 'Weight option prices cannot be negative' });
                return;
            }
        }

        const product = await prisma.product.create({
            data: {
                ...data,
                type,
                currency,
                imageUrl: processedImageUrl,
                basePrice: Number(data.basePrice),
                moq: data.moq ? Number(data.moq) : undefined,
                retailPrice: data.retailPrice ? Number(data.retailPrice) : null,
                stockQuantity: data.stockQuantity ? Number(data.stockQuantity) : null,
                createdByAdminId: adminId,
                ...(weightOptions && weightOptions.length > 0 && {
                    weightOptions: {
                        create: weightOptions.map((opt: any) => ({
                            label: opt.label,
                            price: opt.price ? Number(opt.price) : null,
                            isActive: opt.isActive !== undefined ? opt.isActive : true,
                            stock: opt.stock ? Number(opt.stock) : null
                        }))
                    }
                })
            },
            include: { weightOptions: true }
        });

        await log({ adminId, type: 'ADMIN', action: 'PRODUCT_CREATED', metadata: { productId: product.id, name: product.name } });
        res.status(201).json({ product });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const updateProduct = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const adminId = req.user!.id;
        const id = String(req.params['id']);
        const { weightOptions, imageUrl, ...data } = req.body;

        const existingProduct = await prisma.product.findUnique({ where: { id } });
        if (!existingProduct) { res.status(404).json({ error: 'Product not found' }); return; }

        let processedImageUrl = undefined;
        if (imageUrl !== undefined) {
            if (imageUrl) {
                try {
                    processedImageUrl = processImageUrl(imageUrl);
                } catch (e: any) {
                    res.status(400).json({ error: e.message }); return;
                }
            } else {
                processedImageUrl = null; // allow clearing the image
            }
        }

        const type = data.type || existingProduct.type;
        const currency = type === 'INTERNATIONAL' ? 'USD' : 'INR';

        if (type === 'INTERNATIONAL' && weightOptions && weightOptions.length > 0) {
            res.status(400).json({ error: 'Weight options are not allowed for international products' });
            return;
        }

        if (weightOptions) {
            const hasNegative = weightOptions.some((opt: any) => opt.price !== undefined && opt.price !== null && Number(opt.price) < 0);
            if (hasNegative) {
                res.status(400).json({ error: 'Weight option prices cannot be negative' });
                return;
            }
        }

        let weightOptionsOperations = undefined;
        if (weightOptions) {
            weightOptionsOperations = {
                deleteMany: {}, // Clean slate
                create: weightOptions.map((opt: any) => ({
                    label: opt.label,
                    price: opt.price ? Number(opt.price) : null,
                    isActive: opt.isActive !== undefined ? opt.isActive : true,
                    stock: opt.stock ? Number(opt.stock) : null
                }))
            };
        } else if (type === 'INTERNATIONAL') {
            weightOptionsOperations = { deleteMany: {} };
        }

        const product = await prisma.product.update({
            where: { id },
            data: {
                ...data,
                type,
                currency,
                ...(processedImageUrl !== undefined && { imageUrl: processedImageUrl }),
                ...(data.basePrice !== undefined && { basePrice: Number(data.basePrice) }),
                ...(data.moq !== undefined && { moq: Number(data.moq) }),
                ...(data.retailPrice !== undefined && { retailPrice: Number(data.retailPrice) }),
                ...(data.stockQuantity !== undefined && { stockQuantity: Number(data.stockQuantity) }),
                updatedByAdminId: adminId,
                ...(weightOptionsOperations && { weightOptions: weightOptionsOperations })
            },
            include: { weightOptions: true }
        });

        await log({ adminId, type: 'ADMIN', action: 'PRODUCT_UPDATED', metadata: { productId: id, updates: Object.keys(data) } });
        res.status(200).json({ product });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteProduct = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const adminId = req.user!.id;
        const id = String(req.params['id']);

        const product = await prisma.product.delete({ where: { id } });
        await log({ adminId, type: 'ADMIN', action: 'PRODUCT_DELETED', metadata: { productId: id, name: product.name } });
        res.status(200).json({ message: 'Product deleted' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getProductDetail = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const id = String(req.params['id']);

        const product = await (prisma.product as any).findUnique({
            where: { id },
            include: {
                category: { select: { id: true, name: true } },
                createdByAdmin: { select: { id: true, name: true, email: true } },
                weightOptions: true,
            }
        });

        if (!product) { res.status(404).json({ error: 'Product not found' }); return; }

        let updatedByAdmin = null;
        if (product.updatedByAdminId) {
            updatedByAdmin = await (prisma.user as any).findUnique({
                where: { id: product.updatedByAdminId },
                select: { id: true, name: true, email: true }
            });
        }

        // Fetch logs for this product. 
        // Note: Our log structure puts productId in metadata. Prisma JSON query is complex conceptually sometimes, 
        // so we'll fetch ADMIN logs and filter, or just rely on getting recent. 
        // Better: Fetch logs where metadata contains productId.
        const logs = await (prisma.activityLog as any).findMany({
            where: {
                type: 'ADMIN',
                metadata: { path: ['productId'], equals: id } as any // Using Prisma JSON filter
            },
            include: { admin: { select: { id: true, name: true } } },
            orderBy: { createdAt: 'desc' }
        });

        res.status(200).json({ product: { ...product, updatedByAdmin }, logs });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
