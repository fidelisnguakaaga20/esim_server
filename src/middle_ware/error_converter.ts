import { ZodError } from 'zod';
import { StatusCodes, getReasonPhrase } from 'http-status-codes';
import { ApiError } from './app_error';
import type { Request, Response, NextFunction } from 'express';

const error_converter = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log(err, 'finding greate work');

  // if (err instanceof ZodError) {
  //   const message = err.errors
  //     .map((issue: any) => {
  //       const path = issue.path.join('.');
  //       return path ? `${path}: ${issue.message}` : issue.message;
  //     })
  //     .join(', ');

  //   err = new ApiError(StatusCodes.BAD_REQUEST, message);
  // }

  if (err instanceof ZodError) {
    // Convert array of issues into a key-value object
    const formattedErrors: any = err.issues.reduce(
      (acc: Record<string, string>, issue) => {
        const path = issue.path.join('.');
        acc[path] = issue.message;
        return acc;
      },
      {}
    );

    err = new ApiError(
      StatusCodes.BAD_REQUEST,
      'Validation Error',
      undefined,
      formattedErrors
    );
  }

  if (!(err instanceof ApiError)) {
    const statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
    const message = err.message || getReasonPhrase(statusCode);
    err = new ApiError(statusCode, message, err.stack);
  }
  next(err);
};

export default error_converter;
