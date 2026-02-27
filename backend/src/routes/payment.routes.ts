import { Router } from 'express';
import { initiateWhatsAppPayment } from '../controllers/payment.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// Protect this route - only logged-in users can create an order
router.post('/whatsapp', authenticateToken, initiateWhatsAppPayment);

export default router;
