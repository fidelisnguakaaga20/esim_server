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

export function sessionAuth(req: Request, res: Response, next: NextFunction) {
  try {
    // Check if user exists on session
    if (!req.session || !req.session.user) {
      return res.status(401).json({
        success: false,
        message: 'Session expired or not found. Please login again.',
      });
    }

    const cookie = req.session.cookie;
    if (cookie.expires && new Date(cookie.expires) < new Date()) {
      req.session.destroy(() => {});
      return res.status(401).json({
        success: false,
        message: 'Session expired. Please login again.',
      });
    }

    next();
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Session validation failed',
    });
  }
}
