import type { Request, Response, NextFunction } from 'express';
import { asynchandler } from '../utils/asyncHandler.js';
import { sendError } from '../utils/response.js';
import {JwtUser,Role} from '../types/auth.type.js';

export const authorizeRoles = (...allowedRoles: Role[]) => {
  return asynchandler(
    async (req: Request, res: Response, next: NextFunction):Promise<void> => {
      const user = req.user as JwtUser;

      if (!user) {
        sendError(res, 404, "User not found");
        return;
      }

      if (!allowedRoles.includes(user.role)) {
        sendError(
          res,
          403,
          "Forbidden - Insufficient permissions"
        );
        return;
      }

      next();
    }
  );
};