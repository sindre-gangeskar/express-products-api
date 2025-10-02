import asyncHandler from '@/middleware/asyncHandler';
import express, { NextFunction, Request, Response } from 'express';
import ProductService from '@/services/ProductService';
import type { JSONResponse } from '@/types/definitions';
const router = express.Router();

router.get('/', asyncHandler(async function (req: Request, res: Response, next: NextFunction) {
  const products = await ProductService.getAll();
  return res.status(200).json({ status: "success", message: "Successfully retrieved products", data: products } as JSONResponse)
}))

export default router;