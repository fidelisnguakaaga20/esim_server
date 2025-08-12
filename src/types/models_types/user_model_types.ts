import { Document } from 'mongoose';

export interface Device {
  deviceId: string;
  name: string;
  type: string;
  ipAddress?: string;
  location?: string;
  isActive: boolean;
  lastUsedAt: Date;
  createdAt: Date;

  current_plan?: {
    id: string;
    name: string;
    dataAmount: number;
    validityDays: number;
    price: number;
    isActive: boolean;
    startedAt: Date;
  };
  plan_count?: number;
  active_current_plan?: boolean;
}

export interface Bundle {
  id: string;
  name: string;
  dataAmount: number;
  validityDays: number;
  price: number;
  isActive: boolean;
  createdAt: Date;
}

export interface ESim {
  iccid?: string;
  activationCode?: string;
  activatedAt?: Date;
  isActive?: boolean;
}

export interface Address {
  street?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
}

export interface User_Type extends Document {
  googleId?: string;
  email: string;
  password?: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  profile_pic?: string;
  profile_pic_id?: string;
  male?: string;
  time_zone?: string;

  eSim?: ESim;

  referralCode?: string;
  referredBy?: string;
  promoCodesUsed?: string[];

  preferred_currency?: string;
  address?: Address;
  balance?: number;
  bundle?: Bundle;
  devices: Device[];

  otp?: string;
  otpExpiry?: Date;
  otpVerified?: boolean;

  isEmailVerified?: boolean;
  provider?: string;
  providerId?: string;
  account_restricted?: boolean;

  createdAt: Date;
  updatedAt: Date;
}
