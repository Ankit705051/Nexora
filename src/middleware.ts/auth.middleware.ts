
import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import type { JwtPayload, JwtUser } from "../types/auth.type.js";
import { asynchandler } from "../utils/asyncHandler.js";
import { sendError } from "../utils/response.js";
import { prisma } from "../lib/prisma.js";

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;

if (!ACCESS_TOKEN_SECRET) {
    throw new Error("ACCESS_TOKEN_SECRET is missing");
}

const authenticateUser = asynchandler(
    async (req: Request, res: Response, next: NextFunction): Promise<void> => {

        const authHeader = req.headers.authorization;

        const token = authHeader?.startsWith("Bearer ")
            ? authHeader.slice(7)
            : req.cookies?.accessToken;

        if (!token) {
            sendError(res, 401, "Unauthorized");
            return;
        }

        let decoded: JwtPayload;
        try {
            decoded = jwt.verify(
                token,
                ACCESS_TOKEN_SECRET
            ) as JwtPayload;

            if (!decoded.sub) {
                sendError(res, 401, "Invalid Token Payload");
                return;
            }

        } catch {
            sendError(res, 401, "Invalid or Expired Access Token");
            return;
        }
        const user = await prisma.user.findUnique({
            where: { id: decoded.sub },
            select: {
                id: true,
                email: true,
                role: true,
                name: true,
                phoneNumber: true,
                whatsAppNumber: true,
                location: true
            }
        });

        if (!user) {
            sendError(res, 401, "User Not Found");
            return;
        }

        req.user = user as JwtUser;

        next();
    }
);

export default authenticateUser;
