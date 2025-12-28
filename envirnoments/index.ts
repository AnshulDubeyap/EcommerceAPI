import dotenv from "dotenv";
dotenv.config();
import { getENVvariables } from "../helpers/helper.envirnoment";

export const envirnoment = {
    APP:{
        PORT: getENVvariables("PORT"),
        ROUTE_PREFIX: getENVvariables("ROUTE_PREFIX")
    },
    DB:{
        MONGODB_URI: getENVvariables("MONGODB_URI")
    },
    CLOUDINARY:{
        CLOUDINARY_CLOUD_NAME: getENVvariables("CLOUDINARY_CLOUD_NAME"),
        CLOUDINARY_API_KEY: getENVvariables("CLOUDINARY_API_KEY"),
        CLOUDINARY_API_SECRET: getENVvariables("CLOUDINARY_API_SECRET")
    },
    SESSION:{
        SESSION_SECRET: getENVvariables("SESSION_SECRET"),
        SESSION_COLLECTION_NAME: getENVvariables("SESSION_COLLECTION_NAME"),
        COOKIE_MAX_AGE: getENVvariables("COOKIE_MAX_AGE"),
        COOKIE_TOUCH_AFTER: getENVvariables("COOKIE_TOUCH_AFTER"),
        SESSION_TLL: getENVvariables("SESSION_TLL")        
    },
    HEADERS:{
        USERNAME: getENVvariables("HEADERS_USERNAME"),
        PASSWORD: getENVvariables("HEADERS_PASSWORD")
    },
    MAILER:{
        MAILER_EMAIL: getENVvariables("MAILER_EMAIL"),
        MAILER_PASSWORD: getENVvariables("MAILER_PASSWORD"),
        MAILER_EMAIL_HOST: getENVvariables("MAILER_EMAIL_HOST"),
        MAILER_EMAIL_PORT: getENVvariables("MAILER_EMAIL_PORT")
    }
}