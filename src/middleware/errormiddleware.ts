import { Request, Response, NextFunction } from 'express';
import ApiError from '../utils/error';

export function errorHandler(err: any, _req: Request, res: Response, _next:NextFunction) {
    if(err instanceof ApiError){
        const body = {
            success: false,
            error: err.message,
            details: err.details
        }
        if(err.details){
            body.details = err.details;
        }
        res.status(err.statusCode).json(body);
        return;
    }
    res.json({ error: 'Internal Server Error' });
}