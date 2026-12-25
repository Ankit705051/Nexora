
import type { Response ,Request,NextFunction} from "express";
import { AppError } from "../utils/AppError.js";
import { ZodError } from "zod";
import { Prisma } from "../generated/prisma/client.js";
import { logger } from "../config/logger.js";

export const errorHandler = (
    err: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    logger.error({ err }, "Request failed");

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            ...(err.code && { code: err.code }),
        });
    }

    const bodyErr = err as {
        type?: string;
        statusCode?: number;
        code?: string;
        message?: string;
    };
    if (
        bodyErr.type === "entity.parse.failed" ||
        bodyErr.type === "entity.too.large"
    ) {
        return res.status(
            bodyErr.type === "entity.too.large" ? 413 : 400
        ).json({
            success: false,
            message:
                bodyErr.type === "entity.parse.failed"
                    ? "Invalid JSON payload"
                    : "Request body is too large",
            code:
                bodyErr.type === "entity.parse.failed"
                    ? "INVALID_JSON"
                    : "PAYLOAD_TOO_LARGE",
        });
    }
    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            code: "VALIDATION_ERROR",
            details: err.issues,
        });
    }
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        switch (err.code) {
            case "P2002":
                return res.status(409).json({
                    success: false,
                    message: "A record with this value already exists",
                    code: "DUPLICATE_RECORD",
                });

            case "P2003":
                return res.status(400).json({
                    success: false,
                    message: "Related record does not exist",
                    code: "FOREIGN_KEY_ERROR",
                });

            case "P2025":
                return res.status(404).json({
                    success: false,
                    message: "Requested record was not found",
                    code: "RECORD_NOT_FOUND",
                });

            default:
                return res.status(500).json({
                    success: false,
                    message: "Database operation failed",
                    code: "DATABASE_ERROR",
                });
        }
    }
    if (err instanceof Error && err.name === "MulterError") {
        const multerError = err as Error & { code?: string };

        return res.status(400).json({
            success: false,
            message:
                multerError.code === "LIMIT_FILE_SIZE"
                    ? "File size exceeds the 10MB limit"
                    : multerError.message,
            code: "UPLOAD_ERROR",
        });
    }
    const statusCode =
        typeof bodyErr.statusCode === "number" &&
        bodyErr.statusCode >= 400 &&
        bodyErr.statusCode <= 599
            ? bodyErr.statusCode
            : 500;

    return res.status(statusCode).json({
        success: false,
        message:
            process.env.NODE_ENV === "production"
                ? "An unexpected error occurred"
                : err instanceof Error
                    ? err.message
                    : "An unexpected error occurred",
        ...(bodyErr.code && { code: bodyErr.code }),
    });
};
