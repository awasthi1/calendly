import { routeNotFoundError } from "../utils/error";
import { Request, Response, NextFunction } from 'express';

export function routeNotFoundHandler(_req: Request, _res: Response, next: NextFunction) {
    next(routeNotFoundError(`Route ${_req.url} not found`));
}