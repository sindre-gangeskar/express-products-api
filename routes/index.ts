import express from 'express';
import asyncHandler from '@/middleware/asyncHandler';
import type { Request, Response, NextFunction } from 'express';
const router = express.Router();

router.get('/', asyncHandler(async function (req: Request, res: Response, next: NextFunction) {
    return res.status(200).json({ message: "Welcome to a basic product API you can use to fetch products from!" })
}));

export default router;