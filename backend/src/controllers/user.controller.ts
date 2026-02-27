import { Response } from 'express';
import { prisma } from '../server';
import { AuthRequest } from '../middleware/auth.middleware';

// GET /api/user/me — return the full profile of the logged-in user
export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const user = await (prisma.user.findUnique as any)({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                phone: true,
                country: true,
                companyRole: true,
                companyName: true,
                registrationNumber: true,
                taxId: true,
                address: true,
                city: true,
                state: true,
                website: true,
                businessType: true,
                verificationStatus: true,
                verificationNote: true,
                createdAt: true,
            },
        });

        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        res.status(200).json({ user });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// PATCH /api/user/profile — update personal profile fields
export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const { name, phone, country, companyRole } = req.body;

        if (!name || name.trim() === '') {
            res.status(400).json({ error: 'Name is required.' });
            return;
        }

        const updated = await (prisma.user.update as any)({
            where: { id: userId },
            data: {
                name: name.trim(),
                phone: phone?.trim() || null,
                country: country?.trim() || null,
                companyRole: companyRole?.trim() || null,
            },
            select: {
                id: true,
                email: true,
                name: true,
                phone: true,
                country: true,
                companyRole: true,
                verificationStatus: true,
            },
        });

        res.status(200).json({ message: 'Profile updated successfully.', user: updated });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// PATCH /api/user/company — update company details and set status to UNDER_REVIEW
export const updateCompany = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const {
            companyName,
            registrationNumber,
            taxId,
            address,
            city,
            state,
            country,
            website,
            businessType,
        } = req.body;

        if (!companyName || companyName.trim() === '') {
            res.status(400).json({ error: 'Company name is required.' });
            return;
        }

        const updated = await (prisma.user.update as any)({
            where: { id: userId },
            data: {
                companyName: companyName.trim(),
                registrationNumber: registrationNumber?.trim() || null,
                taxId: taxId?.trim() || null,
                address: address?.trim() || null,
                city: city?.trim() || null,
                state: state?.trim() || null,
                country: country?.trim() || null,
                website: website?.trim() || null,
                businessType: businessType?.trim() || null,
                verificationStatus: 'UNDER_REVIEW',
                verificationNote: null,
            },
            select: {
                id: true,
                companyName: true,
                verificationStatus: true,
            },
        });

        res.status(200).json({
            message: 'Company details submitted. Your profile is now under review.',
            user: updated,
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
