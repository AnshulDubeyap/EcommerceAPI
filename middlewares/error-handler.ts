import { Request, Response, NextFunction } from "express";
import { CustomError } from "../errors/custom.error";
import { logger } from "../utils/logger";
import { StatusCodes } from "http-status-codes";
import { ValidationError } from "express-validation";

export const validationErrorHandler = (error : any)=>{
    const details = error.details?.body || error.details?.query || error.details?.params || [];

    const errorList : Array<{key: string, message: string}> = [];

    for(const element of details) {
        errorList.push({
            key: element.context?.key || "unknown",
            message: element.message.replace(/"/g, "")  // Clean: "email is required" → "email is required"
        });
    }

    return errorList;
}


export const mainErrorHandler = (err : any, req : Request, res : Response, next : NextFunction)=>{

    if(err instanceof CustomError) {
        return res.status(err.statusCode).json({
            status: false,
            statusCode: err.statusCode,
            message: err.message
        });
    }

    if(err instanceof ValidationError) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            status: false,
            statusCode: StatusCodes.BAD_REQUEST,
            message: "Validation error",
            errors: validationErrorHandler(err)
        });
        
    }

    logger.error("[Unexpected Error]", err);

    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        status: false,
        statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
        message: "Something went wrong"
    });

}


