import { AsyncHandlerType } from '@/types/definitions';
import type { Request, Response, NextFunction } from 'express';

function asyncHandler(fn: AsyncHandlerType["fn"]) {
  return function (req: Request, res: Response, next: NextFunction) {
    Promise.resolve(fn(req, res, next)).catch(next);
  }
}

export default asyncHandler;