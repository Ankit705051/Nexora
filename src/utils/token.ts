
import jwt from "jsonwebtoken";

import { randomBytes,createHash } from "crypto";


const ACCESS_TOKEN=process.env.ACCESS_TOKEN as string;
const REFRESH_TOKEN=process.env.REFRESH_TOKEN as string;
const HASH_TOKEN=process.env.HASH_TOKEN as string;

export const generateAccessToken=(userId:string|object):string=>{
    return jwt.sign(
        {sub:userId},
        ACCESS_TOKEN,
        {expiresIn:"15m"}
    )
}

export const generateRefreshToken=(userId:string):string=>{
    return jwt.sign(
        {sub:userId},
        REFRESH_TOKEN,
        {expiresIn:"15d"}
    )
}

export const generateVerificationToken =():string=>{
      return randomBytes(32).toString("hex");
}

export const generateResetToken =():string=>{
    return randomBytes(32).toString("hex");
}

export const hashToken=(token:string):string=>{
    return createHash(HASH_TOKEN).update(token).digest("hex");
}