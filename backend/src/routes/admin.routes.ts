import { Router } from 'express';
import {
    getDashboardStats,
    getAllUsers,
    getUserDetail,
    getUserActivity,
    getAllOrders,
    createOrder,
    updateOrderStatus,
    verifyUser,
    getLogs,
} from '../controllers/admin.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth.middleware';

const router = Router();

// All admin routes require a valid JWT + ADMIN role
router.use(authenticateToken, requireAdmin);

// Dashboard
router.get('/dashboard-stats', getDashboardStats);

// Users
router.get('/users', getAllUsers);
router.get('/user/:id', getUserDetail);
router.get('/user/:id/activity', getUserActivity);

// Orders
router.get('/orders', getAllOrders);
router.post('/order', createOrder);
router.patch('/order/:id/status', updateOrderStatus);

// Verification
router.patch('/user/:id/verify', verifyUser);

// Logs
router.get('/logs', getLogs);

export default router;
