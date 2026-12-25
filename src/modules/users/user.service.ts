import * as userRepository from "./user.repository.js";
import {hashPassword,comparePassword} from "../../utils/password.js";
import { AppError } from "../../utils/AppError.js";
import { z } from "zod";
import {registerSchema,loginSchema} from "./user.schema.js"
import {generateAccessToken,
    generateRefreshToken,
    generateVerificationToken,
    hashToken,
} from "../../utils/token.js"
import { sendVerficationEmail } from "../../utils/mail.js";
type RegisterUserInput=z.infer<typeof registerSchema>;
type LoginUserInput=z.infer<typeof loginSchema>

export const registerUserService=async(data:RegisterUserInput)=>{
    const existingUser=await userRepository.findUserByemail(data.email);
    if(existingUser){
         throw new AppError(409,"Email already registered","EMAIL_ALREADY_EXISTS");
    }

    const hassedPassword=await hashPassword(data.password);
    const verificationToken=generateVerificationToken();
    const user=await userRepository.createuser({
        ...data,
        password:hassedPassword,
        verificationToken,
    })
   await sendVerficationEmail(data.email, data.name, verificationToken);
    const token=generateAccessToken(user.id);

    return {user,token,verificationToken};
}

export const loginUserService=async(data:LoginUserInput)=>{
    const user=await userRepository.findUserByemail(data.email);
    if(!user){
        throw new AppError(404,"Email does not exist please signup","User not Found");
    }
    const isPassword=await comparePassword(data.password,(user as typeof user & { password: string }).password)
    if(!isPassword){
        throw new AppError(401,"Invalid email or password","INVALID_CREDENTIALS");
    }

    const accessToken=generateAccessToken(user.id);
    const refreshToken=generateRefreshToken(user.id);
    const hashedRefreshToken=hashToken(refreshToken);

    return {user,accessToken,refreshToken,hashedRefreshToken};
}