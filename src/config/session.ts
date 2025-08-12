import MongoStore from 'connect-mongo';
import session from 'express-session';

export const session_middleware = session({
  secret: process.env.SESSION_SECRET || 'your-session-secret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl:
      process.env.MONGODB_URI || 'mongodb://localhost:27017/your-db-name',
    collectionName: 'sessions',
    ttl: 14 * 24 * 60 * 60, // session lifetime in seconds
  }),
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24, // 1 day
  },
});
