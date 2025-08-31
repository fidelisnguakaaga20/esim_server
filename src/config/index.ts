import dotenv from 'dotenv';
dotenv.config();

export const configs = {
  PORT: process.env.PORT,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET!,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  GOOGLE_CALLBACK_URL: process.env.GOOGLE_CALLBACK_URL,
  SERVER_BASE_URL: process.env.SERVER_BASE_URL,
  SESSION_SECRET: process.env.SESSION_SECRET,
  USER_EMAIL: process.env.USER_EMAIL,
  APP_PASSWORD: process.env.APP_PASSWORD,
  FRONTEND_URL: process.env.FRONTEND_URL,
  COMPANY_NAME: process.env.COMPANY_NAME,
  ESIM_THIRD_PARTY: process.env.ESIM_THIRD_PARTY,
  TIMEOUT: process.env.TIMEOUT,
  RETRIES: process.env.RETRIES,
  AWS_ACCOUNT_ID: process.env.AWS_ACCOUNT_ID,
  CDK_DEFAULT_REGION: process.env.CDK_DEFAULT_REGION,
  AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
};
