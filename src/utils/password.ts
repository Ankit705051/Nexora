import bcryptjs from "bcryptjs";
const saltRounds=10;
export const hashPassword=async(password:string):Promise<string>=>{
    const salt=await bcryptjs.genSalt(saltRounds);
    const hashedPassword=await bcryptjs.hash(password,salt);
    return hashedPassword;
}
export const comparePassword=async(password:string,hashedPassword:string):Promise<boolean>=>{
    return await bcryptjs.compare(password,hashedPassword);
}   
