import {envirnoment} from "./envirnoments/index";
import express from "express";
import { logger } from "./utils/logger";
import {connectMongo} from "./database/index";
import morgan from "morgan";
import cors from "cors";
import session from "express-session";
import { MongoStore } from "connect-mongo";
import combinedRoutes from "./features";


const app = express();


const setupMiddleware = () => {
    logger.info("[Setting up the middleware]");

    app.use(express.json());
    app.use(cors({ credentials: true, origin: true }));

    morgan.token("date",() => {
        return new Date().toString(); // custom token named date is created, can be used in a logger formate
    })

    morgan.format("Anshul", `:method :url :status :res[content-length] - :response-time ms :remote-addr - :remote-user [:date]`) // creating a formate (takes two strings as input)

    app.use(
        morgan("Anshul", {
            stream: {
                write: (msg) => logger.info(msg.trim()), // write message to logger
            },
        })
    )

    app.use(
        session({
            secret:envirnoment.SESSION.SESSION_SECRET,
            resave: false, // session Id will not change with every request
            saveUninitialized:false, // Do NOT save a session to the database unless we actually put something in it (like user info, id etc)
            cookie:{
                maxAge:Number.parseInt(envirnoment.SESSION.COOKIE_MAX_AGE),
                sameSite:"lax", // in case of crossSite cookies will send to Only on top-level GET requests (links) 
                secure:false
            },
            store: new MongoStore({
                mongoUrl:envirnoment.DB.MONGODB_URI,
                collectionName:envirnoment.SESSION.SESSION_COLLECTION_NAME,
                touchAfter:Number.parseInt(envirnoment.SESSION.COOKIE_TOUCH_AFTER, 10), // how often MongoDB session is allowed to be updated
                ttl:Number.parseInt(envirnoment.SESSION.SESSION_TLL) // how long a session is allowed to live in MongoDB
            }),
            rolling:true // with every request the expiration time will be set to new 
        })
    )

    logger.info("[all middlewares are configured]")
    
}


const setupRoutes = (prefix : string)=>{

    logger.info("[configuring all the routes]");


    for (const [path, { handler, middlewares }] of combinedRoutes) {
        app.use(`${prefix}/${path}`, ...middlewares, handler);
    }

}


const configureAppLayer = async () => {
    setupMiddleware();
    setupRoutes(envirnoment.APP.ROUTE_PREFIX);
    await connectMongo();
}

export {app, configureAppLayer}