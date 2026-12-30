import { z } from "zod";
export declare const registerSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
    phoneCountryCode: z.ZodString;
    phoneNumber: z.ZodString;
    whatsAppCountryCode: z.ZodOptional<z.ZodString>;
    whatsAppNumber: z.ZodOptional<z.ZodString>;
    location: z.ZodString;
}, z.core.$strip>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
