import rateLimit from "express-rate-limit";

const Rate_LIMIT_WINDOW = Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000;
const Rate_LIMIT_MAX = Number(process.env.GLOBAL_RATE_LIMIT_MAX) || 100;
const Rate_LIMIT_AUTH_MAX = Number(process.env.AUTH_RATE_LIMIT_MAX) || 10;

export const globalRateLimiter=rateLimit({
    windowMs: Rate_LIMIT_WINDOW,
    max: Rate_LIMIT_MAX,
    message:{ 
        success:false,
        message :"Too many requests from this IP, please try again later."
     },
    statusCode: 429,
    standardHeaders: true,
    legacyHeaders: false,
})

export const authRateLimiter=rateLimit({
    windowMs: Rate_LIMIT_WINDOW,
    max: Rate_LIMIT_AUTH_MAX,
    message:{
        success:false,
        message :"Too many requests from this IP, please try again later."
     },
    statusCode: 429,
    standardHeaders: true,
    legacyHeaders: false,
})