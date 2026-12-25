import {randomUUID} from "crypto";
import {Request, Response, NextFunction} from "express";

export const requestIdMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
)=>{
    req.requestId=randomUUID();
    res.setHeader("X-Request-Id", req.requestId);
    req.requestId=req.requestId;
    next();
}