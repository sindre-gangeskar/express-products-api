import type { Request, Response, NextFunction } from "express";
import { ErrorType } from "@/types/definitions";
function errorHandler(err: ErrorType, req: Request, res: Response, next: NextFunction) {
  console.error(err);
  return res.status(err.statusCode ?? 500).json({ statusCode: err.statusCode ?? 500, message: err.message ?? "An internal server error has occurred" });
}

export default errorHandler;