import { Response } from 'express';
import { prisma } from '../server';
import { AuthRequest } from '../middleware/auth.middleware';

export const initiateWhatsAppPayment = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }

        const { totalAmount, orderType } = req.body;

        if (!totalAmount || !orderType) {
            res.status(400).json({ error: 'Missing required fields: totalAmount, orderType' });
            return;
        }

        // Generate a unique reference for WhatsApp
        const whatsAppReference = `ORD-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

        // Create the order with status PENDING
        const newOrder = await prisma.order.create({
            data: {
                userId,
                totalAmount,
                orderType,
                paymentMethod: 'WHATSAPP_MANUAL',
                status: 'PENDING',
                whatsAppReference
            }
        });

        const whatsAppLink = `https://wa.me/919500714226?text=Order%20Ref%20${whatsAppReference}%20Amount%20${totalAmount}`;

        res.status(201).json({
            message: 'Order created successfully. Please complete payment via WhatsApp.',
            order: newOrder,
            whatsAppLink
        });

    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
