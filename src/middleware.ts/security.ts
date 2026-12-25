import helmet from "helmet";
import cors from "cors";
import  express from "express";
import type {Express} from "express";
import "dotenv/config.js";


export const securityMidleware=(app:Express)=>{
    app.use(
        helmet({
            contentSecurityPolicy:false
        })
    );
    const allowedOrigins=[
        process.env.FRONTEND_URL,
        process.env.BASE_URL,
        "http://localhost:3000",
        "http://localhost:5173",
    ].filter((origin):origin is string=>Boolean(origin));
    app.use(
        cors({
            origin: (origin, callback) => {
                if (!origin || allowedOrigins.includes(origin)) {
                    callback(null, true);
                } else {
                    callback(new Error("Not allowed by CORS"));
                }
            },
            credentials: true,
            methods:["GET","POST","OPTIONS","PATCH","PUT","DELETE"],
            allowedHeaders:["Content-Type","Authorization","x-Request-Id"],
        })
    );

    app.use(express.json({limit:"10mb"}));
    app.use(express.urlencoded({limit:"10mb", extended:true}));

}

