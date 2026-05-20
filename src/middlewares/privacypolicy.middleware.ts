// src/middlewares/privacypolicy.middleware.ts
import { Request, Response, NextFunction } from "express";
import { apiResponse } from "../utils/apiResponse";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error("❌ Error:", err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json(
    apiResponse(false, message, null, statusCode)
  );
};