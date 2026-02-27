import { Router } from 'express';
import { getMe, updateProfile, updateCompany } from '../controllers/user.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

router.get('/me', authenticateToken, getMe);
router.patch('/profile', authenticateToken, updateProfile);
router.patch('/company', authenticateToken, updateCompany);

export default router;
