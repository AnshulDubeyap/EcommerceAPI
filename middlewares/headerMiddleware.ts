import { Request, Response, NextFunction } from "express";
import {  envirnoment } from "../envirnoments/index";
import { StatusCodes } from "http-status-codes";


export const headerMiddleware = (req : Request, res : Response, next : NextFunction) => {
    if (req.headers.authorization) {
        const [, b64Auth] = req.headers.authorization.split(' ');
        const [username, password] = Buffer.from(b64Auth, 'base64')
            .toString()
            .split(':');
        if (
            username !==  envirnoment.HEADERS.USERNAME &&
            password !==  envirnoment.HEADERS.PASSWORD
        ) {
            res.status(StatusCodes.UNAUTHORIZED).send({
                error: {
                    message: 'Unauthorized'
                },
                status: false,
                statusCode: StatusCodes.UNAUTHORIZED
            });
        } else {
            next();
        }
    } else {
        res.status(StatusCodes.UNAUTHORIZED).send({
            error: {
                message: 'Unauthorized'
            },
            status: false,
            statusCode: StatusCodes.UNAUTHORIZED
        });
    }
   
};