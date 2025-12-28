import { Request, Response, NextFunction, Router } from "express";
import { string } from "joi";

export type middlewareFunctionType = (req: Request, res: Response, next: NextFunction) => void;

export type RouteConfig = {
    handler: Router,
    middlewares: middlewareFunctionType[]
}

export type Route = [string, RouteConfig];

