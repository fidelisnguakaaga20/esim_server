import 'express-session';

declare module 'express-session' {
  interface SessionData {
    user: {
      id: any;
      email: string;
      first_name: string;
      last_name: string;
    };
  }
}
