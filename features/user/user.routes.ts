import {Router} from "express";
import userController from "./user.controller";
import { RouteConfig } from "../../types/routes.config";
import { mainErrorHandler } from "../../middlewares/error-handler";
import { headerMiddleware } from "../../middlewares/headerMiddleware";


const userRoutes = Router();

userRoutes
    .post("/register", userController.createUser)
    .use(mainErrorHandler);

const routes : [string, RouteConfig][] = [
    ['user', { handler: userRoutes, middlewares: [headerMiddleware] }]
]
export { routes };