import type { Request, Response, NextFunction } from "express";

export interface ErrorType {
  statusCode: number
  message: Error[ "message" ];
  name: Error[ "name" ];
  stack: Error[ 'stack' ]
}

export interface AsyncHandlerType {
  fn: (req: Request, res: Response, Next: NextFunction) => Promise<unknown>
}

export interface JSONResponse {
  statusCode?: number;
  status: "success" | "fail" | "error";
  message?: string;
  data?: {}
}