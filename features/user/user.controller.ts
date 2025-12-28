import { Request, Response, NextFunction } from "express";
import userService from "./user.service";

const createUser = async(req: Request, res: Response, next: NextFunction) => {

    try {
        
        const deatils = await userService.createSeller(req.body);

        if (!deatils.status) return res.status(deatils.statusCode).json(deatils);

        return res.status(deatils.statusCode).json(deatils);

    } catch (error) {
        
        next(error);
        
    }
}

export default {createUser};