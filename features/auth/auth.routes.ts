import {Router} from "express";
import authController from "./auth.controller";
import { RouteConfig } from "../../types/routes.config";
import { mainErrorHandler } from "../../middlewares/error-handler";
import { headerMiddleware } from "../../middlewares/headerMiddleware";

const authRoutes = Router();

authRoutes
    .post("/login", authController.checkCredentials )
    .get("/me", authController.checkSession)
    .delete("/logout", authController.destorySession)
    .patch("/me/password" ,authController.newPassword)
    .use(mainErrorHandler);

const routes : [string, RouteConfig][] = [
    ['auth', { handler: authRoutes, middlewares: [headerMiddleware] }]
]
export { routes };