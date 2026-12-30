import { prisma } from "../../lib/prisma.js";
import { AppError } from "../../utils/AppError.js";
const publicUserSelect = {
    id: true,
    name: true,
    email: true,
    phoneCountryCode: true,
    phoneNumber: true,
    whatsAppCountryCode: true,
    whatsappNumber: true,
    location: true,
    verified: true,
    createdAt: true
};
export const createuser = async (data) => {
    const { whatsAppNumber, ...rest } = data;
    return await prisma.user.create({
        data: { ...rest, whatsappNumber: whatsAppNumber },
        select: publicUserSelect
    });
};
export const findUserByemail = async (email) => {
    return await prisma.user.findUnique({
        where: { email },
        select: { id: true, email: true }
    });
};
export const findUserById = async (id) => {
    return await prisma.user.findUnique({
        where: { id },
        select: publicUserSelect
    });
};
export const loginUser = async (email) => {
    return prisma.user.findUnique({
        where: { email },
        select: {
            id: true,
            email: true,
            password: true
        }
    });
};
export const verficationMail = async (verificationToken) => {
    const user = await prisma.user.findFirst({
        where: { verificationToken },
    });
    if (!user) {
        throw new AppError(404, "Invalid Token", "INVALID_TOKEN");
    }
    await prisma.user.update({
        where: { id: user.id },
        data: { verified: true, verificationToken: null },
    });
    return { verified: true };
};
//# sourceMappingURL=user.repository.js.map