import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";  
import {globalRateLimiter} from "./middleware.ts/rate.limiter.js";
import { securityMidleware } from "./middleware.ts/security.js"; 
import { loggingMiddleware } from "./middleware.ts/logging.middleware.js";
import { errorHandler } from "./middleware.ts/error.middleware.js";  
import {notFoundMiddleware} from "./middleware.ts/not-found.middleware.js"; 
import { prisma } from "./lib/prisma.js";

import userRoutes from "./modules/users/user.routes.js"




const app = express();
const PORT = process.env.PORT || 3000;
app.use(loggingMiddleware);
securityMidleware(app);
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(globalRateLimiter);

app.use("/api/v1/user",userRoutes);


app.use(errorHandler);
app.use(notFoundMiddleware);
async function testDatebaseConnection(retries: number = 5, delay: number = 2000): Promise<void> {
    for(let i=0;i<retries;i++){
        try{
            await prisma.$connect();
            console.log("Database connection successful");
            return;
        }catch(err){
            console.error(`Database connection failed. Retrying in ${delay/1000} seconds...`, err);
            await new Promise(res=>setTimeout(res,delay));
        }
        if(i===retries-1){
            console.error("Failed to connect to the database after all retries.");
            throw new Error("Database connection failed");
        }
        await new Promise(res=>setTimeout(res,delay));
    }
}

async function startServer(){
    try{
        await testDatebaseConnection();
        const server=app.listen(PORT,()=>{
            console.log(`server is running on port ${PORT}`);
        });

        const shutdown=async()=>{
            console.log("shutting down server...");
            server.close(async()=>{
                try{
                    await prisma.$disconnect();
                    console.log("database disconnected");
                    process.exit(0);
                }catch(error){
                    console.log("shutdown error:",error);
                    process.exit(1);
                }
            })
        }

        process.on("SIGTERM",shutdown);
        process.on("SIGINT",shutdown);
    }catch(error){
        console.log("server statup failed:",error);
        await prisma.$disconnect();
        process.exit(1);
    }
}
startServer();