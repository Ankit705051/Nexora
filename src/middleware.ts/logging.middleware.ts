import {pinoHttp} from "pino-http";
import { logger } from "../config/logger.js";
import {randomUUID} from "crypto";
import {Request} from "express";

export const loggingMiddleware = pinoHttp({
    logger,
    genReqId: (req: Request) => {
        return req.requestId || randomUUID();
    }
});