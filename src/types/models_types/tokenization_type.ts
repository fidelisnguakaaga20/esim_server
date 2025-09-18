import type { Document } from 'mongoose';

export interface ISessionToken extends Document {
  token: string;
  createdAt: Date;
  expiresAt: Date;
}
