import type { Request,Response } from "express";

import { asynchandler } from "../../utils/asyncHandler.js";
import { sendCreated } from "../../utils/response.js";
import { registerUserService,loginUserService } from "./user.service.js";
import {cookieOptions}from "../../utils/cookie.js";

export const registerUser=asynchandler(
    async(req:Request,res:Response)=>{
        const user=await registerUserService(req.body);
        sendCreated(
            res,
            "User registered successfully",
            user
        );
    }
)

export const loginUser=asynchandler(
    async(req:Request,res:Response)=>{
        const result = await loginUserService(req.body);
        res.cookie("accessToken", result.accessToken, cookieOptions);
        res.cookie("refreshToken", result.refreshToken, {
            ...cookieOptions,
            maxAge: 30 * 24 * 60 * 60 * 1000,
        });
        res.status(200).json({ message: "Login successful", user: result.user });
    }
)
