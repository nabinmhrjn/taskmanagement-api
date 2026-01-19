import {Request, Response, NextFunction} from "express";

export const notFound = (req: Request, res: Response, next: NextFunction): void=> {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    })
}

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: err.message || 'Server Error',
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    })
}