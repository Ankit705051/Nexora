import { Request, Response, NextFunction, RequestHandler } from "express";
type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const asynchandler: (fn: AsyncHandler) => RequestHandler;
export {};
