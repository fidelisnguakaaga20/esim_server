// src/middlewares/security.ts
import helmet from 'helmet';
import type { RequestHandler } from 'express';

export const security_middleware: RequestHandler[] = [
  helmet(),
  (req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    next();
  },
];
