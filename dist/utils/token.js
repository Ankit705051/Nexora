import jwt from "jsonwebtoken";
import { randomBytes, createHash } from "crypto";
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;
const REFRESH_TOKEN = process.env.REFRESH_TOKEN;
const HASH_TOKEN = process.env.HASH_TOKEN;
export const generateAccessToken = (userId) => {
    return jwt.sign({ sub: userId }, ACCESS_TOKEN, { expiresIn: "15m" });
};
export const generateRefreshToken = (userId) => {
    return jwt.sign({ sub: userId }, REFRESH_TOKEN, { expiresIn: "15d" });
};
export const generateVerificationToken = () => {
    return randomBytes(32).toString("hex");
};
export const generateResetToken = () => {
    return randomBytes(32).toString("hex");
};
export const hashToken = (token) => {
    return createHash(HASH_TOKEN).update(token).digest("hex");
};
//# sourceMappingURL=token.js.map