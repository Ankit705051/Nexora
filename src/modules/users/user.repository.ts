import  {prisma}  from "../../lib/prisma.js";
import { AppError } from "../../utils/AppError.js";

interface CreateUserData {
    name:string;
    email:string;
    password:string;
    phoneCountryCode:string;
    phoneNumber:string;
    whatsAppCountryCode?:string;
    whatsAppNumber?:string;
    location:string;
    verificationToken:string;
}

const publicUserSelect = {
    id:true,
    name:true,
    email:true,
    phoneCountryCode:true,
    phoneNumber:true,
    whatsAppCountryCode:true,
    whatsappNumber:true,
    location:true,
    verified:true,
    createdAt:true
} as const;

export interface LoginUser {
    id:string;
    email:string;
    password:string;
}
export const createuser=async(data:CreateUserData)=>{
    const { whatsAppNumber, ...rest } = data;
    return await prisma.user.create({
        data: { ...rest, whatsappNumber: whatsAppNumber },
        select:publicUserSelect
    })
}

export const findUserByemail=async(email:string)=>{
    return await prisma.user.findUnique({
        where:{email},
        select:{id:true,email:true}
    })
}

export const findUserById=async(id:string)=>{
    return await prisma.user.findUnique({
        where:{id},
        select:publicUserSelect
    })
}

export const loginUser = async (email:string) => {
    return prisma.user.findUnique({
        where:{email},
        select:{
            id:true,
            email:true,
            password:true
        }
    });
};

export const verficationMail=async(verificationToken:string)=>{
    const user=await prisma.user.findFirst({
        where:{verificationToken},
    })
    if(!user){
        throw new AppError(404,"Invalid Token", "INVALID_TOKEN");
    }
    await prisma.user.update({
    where: { id: user.id },
    data: { verified: true, verificationToken: null },
   });
    return { verified: true };
}