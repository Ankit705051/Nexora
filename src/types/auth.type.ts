export type Role =
    | "USER"
    | "SUPER_ADMIN"
    | "NOTIFICATION_ADMIN";

export interface JwtUser {
    id: string;
    email: string;
    role: Role;
    name?: string | null;
    phoneNumber?: string | null;
    whatsAppNumber?: string | null;
    location?: string | null;
}

export interface JwtPayload {
    sub: string;
    role: Role;
}