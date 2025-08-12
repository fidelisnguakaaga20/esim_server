import type { Request, Response, NextFunction } from 'express';
import logger from '../config/logger';
import { ApiError } from './app_error';
import { StatusCodes } from 'http-status-codes';

export const error_handler = (
  err: ApiError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error({
    message: err.message,
    stack: err.stack,
    method: req.method,
    route: req.originalUrl,
    timestamp: new Date().toISOString(),
  });

  res.status(err.status || StatusCodes.INTERNAL_SERVER_ERROR).json({
    status: 'error',
    message: err.message || 'Something went wrong!',
  });
};
