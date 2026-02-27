import { Router } from 'express';
import { authenticateToken, requireAdmin } from '../middleware/auth.middleware';
import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductDetail
} from '../controllers/settings.controller';

const router = Router();

// Base middleware for all
router.use(authenticateToken, requireAdmin);

// PIN removed — authenticateToken + requireAdmin is sufficient

// Categories
router.get('/categories', getCategories);
router.post('/category', createCategory);
router.patch('/category/:id', updateCategory);
router.delete('/category/:id', deleteCategory);

// Products
router.get('/products', getProducts);
router.post('/product', createProduct);
router.patch('/product/:id', updateProduct);
router.delete('/product/:id', deleteProduct);
router.get('/product/:id', getProductDetail);

export default router;
