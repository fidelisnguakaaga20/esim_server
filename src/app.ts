import httpStatus from 'http-status';
import express from 'express';
import cors from 'cors';
import fileUpload from 'express-fileupload';
import bodyParser from 'body-parser';
import { security_middleware } from './middle_ware/security';
import { ApiError } from './middle_ware/app_error';
import error_converter from './middle_ware/error_converter';
import { error_handler } from './middle_ware/error_handler';
import passport from './config/passport';
import v1_routes from './routes';
import type { Request, Response, NextFunction } from 'express';
import type { Application } from 'express';
import { session_middleware } from './config/session';
import { Buffer_To_Json } from './middle_ware/buffer_parser';
import stripe_webhook from './routes/services_router/stripe_webhook_router';

export const server_app = async (app: Application) => {
  app.use(Buffer_To_Json);

  app.use('/api/v1/stripe_webhook', stripe_webhook);

  app.use(express.json());
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(bodyParser.urlencoded({ extended: true }));

  app.use(fileUpload());

  app.use(session_middleware);

  app.use(...security_middleware);

  app.use(passport.initialize());
  app.use(passport.session());

  app.use('/api/v1', v1_routes);

  // Handle unknown routes
  app.use((req: Request, res: Response, next: NextFunction) => {
    next(new ApiError(httpStatus.NOT_FOUND, 'Not found'));
  });

  // Convert and handle errors
  app.use(error_converter);
  app.use(error_handler);
};
