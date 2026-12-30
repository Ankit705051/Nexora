interface CreateUserData {
    name: string;
    email: string;
    password: string;
    phoneCountryCode: string;
    phoneNumber: string;
    whatsAppCountryCode?: string;
    whatsAppNumber?: string;
    location: string;
    verificationToken: string;
}
export interface LoginUser {
    id: string;
    email: string;
    password: string;
}
export declare const createuser: (data: CreateUserData) => Promise<{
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
}>;
export declare const findUserByemail: (email: string) => Promise<{
    email: string;
    id: string;
} | null>;
export declare const findUserById: (id: string) => Promise<{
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
} | null>;
export declare const loginUser: (email: string) => Promise<{
    email: string;
    id: string;
    password: string;
} | null>;
export declare const verficationMail: (verificationToken: string) => Promise<{
    verified: boolean;
}>;
export {};
