import { Schema, model } from 'mongoose';
import type { Device, User_Type } from '../types/models_types/user_model_types';

const deviceSchema = new Schema<Device>({
  deviceId: { type: String, required: true },
  name: String,
  type: String,
  ipAddress: String,
  location: String,
  isActive: { type: Boolean, default: true },
  lastUsedAt: Date,
  createdAt: { type: Date, default: Date.now },

  // New fields
  current_plan: {
    id: String,
    name: String,
    dataAmount: Number,
    validityDays: Number,
    price: Number,
    isActive: Boolean,
    startedAt: Date,
  },
  plan_count: { type: Number, default: 0 },
  active_current_plan: { type: Boolean, default: false },
});

const user_schema = new Schema<User_Type>(
  {
    googleId: String,
    email: { type: String, required: true, unique: true },
    password: { type: String },
    first_name: { type: String },
    last_name: { type: String },
    phone_number: String,
    profile_pic: String,
    profile_pic_id: String,
    male: String,
    time_zone: String,
    preferred_currency: String,
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      postalCode: String,
    },
    balance: { type: Number, default: 0, min: 0 },
    bundle: {
      id: String,
      name: String,
      dataAmount: Number,
      validityDays: Number,
      price: Number,
      isActive: Boolean,
      createdAt: Date,
    },

    eSim: {
      iccid: String,
      activationCode: String,
      activatedAt: Date,
      isActive: Boolean,
    },

    referralCode: String,
    referredBy: String,
    promoCodesUsed: [String],

    devices: [deviceSchema],

    otp: String,
    otpExpiry: Date,
    otpVerified: { type: Boolean, default: false },

    isEmailVerified: { type: Boolean },
    provider: { type: String },
    providerId: { type: String },
    account_restricted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const UserModel = model<User_Type>('User', user_schema);
