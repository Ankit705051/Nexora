export declare const generateAccessToken: (userId: string | object) => string;
export declare const generateRefreshToken: (userId: string) => string;
export declare const generateVerificationToken: () => string;
export declare const generateResetToken: () => string;
export declare const hashToken: (token: string) => string;
