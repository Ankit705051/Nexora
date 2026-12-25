import type { Request,Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";

export const notFoundMiddleware = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    next(
        new AppError(
            404,
            `The requested URL ${req.originalUrl} was not found on this server.`,
            "NOT_FOUND"
        )
    );
};