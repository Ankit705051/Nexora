import { z } from "zod";
import { registerSchema, loginSchema } from "./user.schema.js";
type RegisterUserInput = z.infer<typeof registerSchema>;
type LoginUserInput = z.infer<typeof loginSchema>;
export declare const registerUserService: (data: RegisterUserInput) => Promise<{
    user: {
        createdAt: Date;
        email: string;
        id: string;
        location: string | null;
        name: string | null;
        phoneCountryCode: string | null;
        phoneNumber: string | null;
        verified: boolean;
        whatsAppCountryCode: string | null;
        whatsappNumber: string | null;
    };
    token: string;
    verificationToken: string;
}>;
export declare const loginUserService: (data: LoginUserInput) => Promise<{
    user: {
        email: string;
        id: string;
    };
    accessToken: string;
    refreshToken: string;
    hashedRefreshToken: string;
}>;
export {};
