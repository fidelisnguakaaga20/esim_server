import type { Request, Response, NextFunction } from 'express';

export const Buffer_To_Json = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (Buffer.isBuffer(req.body)) {
    try {
      const bodyString = req.body.toString('utf8');
      req.body = JSON.parse(bodyString);
      console.log('✅ Converted Buffer to JSON:', req.body);
    } catch (error) {
      console.error('❌ Failed to parse Buffer as JSON:', error);
      return res.status(400).json({
        success: false,
        message: 'Invalid JSON in request body',
      });
    }
  }
  next();
};
