// config/logger.ts
import { createLogger, format, transports } from 'winston';
import 'winston-mongodb';
import { configs } from '.';

const { combine, timestamp, printf, errors, json } = format;

const logger = createLogger({
  level: 'info',
  format: combine(timestamp(), errors({ stack: true }), json()),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'logs/error.log', level: 'error' }),
    new transports.File({ filename: 'logs/combined.log' }),
    new transports.MongoDB({
      level: 'error',
      db: configs.DB_URL as string,
      options: { useUnifiedTopology: true },
      collection: 'log_errors',
    }),
  ],
  exitOnError: false,
});

export default logger;
