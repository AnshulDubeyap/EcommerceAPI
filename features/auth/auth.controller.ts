import { Request, Response, NextFunction } from "express";
import { IChangePasswordRequest, ICheckCredentialsRequest } from "./auth.dto";
import { StatusCodes } from "http-status-codes"; 
import { IMessageResponse } from "../../commons/common.response";
import authService from "./auth.service";
import { logger } from "../../utils/logger";
import  ISession  from "../../types/session";

const checkCredentials = async (
    req: Request<unknown, unknown, ICheckCredentialsRequest>,
    res: Response,
    next: NextFunction
) => {
    try {

        const details: IMessageResponse<any> = await authService.checkCredentials(req.body);


        if (!details.status) {
            return res.status(details.statusCode).json(details);
        }

        if (details.data?.userRole === "seller" && details.data?.isDefault) {
            return res.status(StatusCodes.OK).json({
                ...details,
                message: "First login detected for seller, please change your password"
            });
        }

        const session = req.session as ISession;
        session.user = details.data;

        session.save();

        res.status(StatusCodes.OK).json(details);

        logger.info("[User credentials checked]");
    } catch (error) {
        next(error);
        logger.error(error);
    }
};

const newPassword = async(
    req: Request<unknown, unknown, IChangePasswordRequest>,
    res: Response,
    next: NextFunction
) => {
    try {

        const details : IMessageResponse<any> = await authService.newPasswordUpdate(req.body);

        const session = req.session as ISession;
        session.user = details.data;

        session.save();

        res.status(StatusCodes.OK).json(details);

        logger.info("[Password changed]");
        
    } catch (error) {
        next(error);
        logger.info("[Error changing password]");
        logger.error(error);
    }
};

const checkSession = (req : Request, res : Response) : void=>{
    if("user" in req.session){
        res.status(StatusCodes.OK).json({
            data: req.session.user,
            status: true,
            statusCode: StatusCodes.OK
        });
    }else{
        res.status(StatusCodes.UNAUTHORIZED).json({
            data: null,
            status: false,
            statusCode: StatusCodes.UNAUTHORIZED
        });
    }

};

const destorySession = (req : Request, res : Response) : void=>{
    req.session.destroy((err) =>{
        if(err){
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                data: null,
                status: false,
                statusCode: StatusCodes.INTERNAL_SERVER_ERROR
            });
        }
        res.status(StatusCodes.OK).json({
            data: null,
            status: true,
            statusCode: StatusCodes.OK
        });
    });


}


export default { checkCredentials, newPassword, checkSession, destorySession };
