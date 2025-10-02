import { ErrorType } from "../types/definitions";

export function createAndThrowError(statusCode: number, message: string, name: string): ErrorType {
  const error = new Error(message) as ErrorType;
  error.name = name ?? "UnknownError";
  error.statusCode = statusCode ?? 500;
  throw error;
}