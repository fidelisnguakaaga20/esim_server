import type { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';

export const isAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.session?.user) {
    next();
  } else {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ success: false, message: 'Unauthorized' });
  }
};
