import { z } from "zod";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,128}$/;
const phoneNumber_REGEX = /^\d{6,14}$/;
const phoneCountryCode_REGEX = /^\+[1-9]\d{0,2}$/;
export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "user must be at least 3 characters")
        .max(30, "Name must be at most characters"),
    email: z
        .string()
        .trim()
        .toLowerCase()
        .regex(EMAIL_REGEX, "must be no whitespace exaclty one @ seprator, a domaincontaining dot and non emeotylocal and domail protions")
        .email("please enter the valid email"),
    password: z
        .string()
        .regex(PASSWORD_REGEX, "password must be at least 8 characters, one uppercase letter, one lowercase letter, one digit,onespecial letter"),
    phoneCountryCode: z
        .string()
        .regex(phoneCountryCode_REGEX, "Invalid country calling code"),
    phoneNumber: z
        .string()
        .regex(phoneNumber_REGEX, "Invalid phone number"),
    whatsAppCountryCode: z
        .string()
        .regex(phoneCountryCode_REGEX, "Invalid country whatsApp code")
        .optional(),
    whatsAppNumber: z
        .string()
        .regex(phoneNumber_REGEX, "Invalid whatsApp number")
        .optional(),
    location: z.string()
        .trim()
        .max(100, "address must be 100 characters"),
});
export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("inbalid email adress"),
    password: z
        .string()
        .max(128, "password cannot be exceed 128 characters")
}).refine((data) => Boolean(data.email), { message: "please provide email and password ", });
//# sourceMappingURL=user.schema.js.map