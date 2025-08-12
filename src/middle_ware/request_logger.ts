// middleware/requestLogger.ts
import type { Request, Response, NextFunction } from 'express';
import logger from '../config/logger';

const request_logger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();

  res.on('finish', () => {
    const { method, originalUrl } = req;
    const { statusCode } = res;
    const duration = Date.now() - start;

    const logMessage = {
      method,
      route: originalUrl,
      statusCode,
      responseTime: `${duration}ms`,
      timestamp: new Date().toISOString(),
    };

    logger.info('HTTP Request', logMessage);
  });

  next();
};

export default request_logger;
