import { Schema, model, Document } from 'mongoose';

export interface ISessionToken extends Document {
  token: string;
  createdAt: Date;
  expiresAt: Date;
  lastRefreshStatus: 'success' | 'failed' | 'pending';
  lastRefreshMessage?: string;
}

const SessionTokenSchema = new Schema<ISessionToken>({
  token: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true },
  lastRefreshStatus: {
    type: String,
    enum: ['success', 'failed', 'pending'],
    default: 'pending',
  },
  lastRefreshMessage: { type: String },
});

export const SessionToken = model<ISessionToken>(
  'SessionToken',
  SessionTokenSchema
);
