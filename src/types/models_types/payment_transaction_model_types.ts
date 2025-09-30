import { Document } from 'mongoose';

export interface Payment_Transaction_Type extends Document {
  package_id: string;
  country: string;
  first_name: string;
  last_name: string;
  address: string;
  state?: string;
  city?: string;
  pincode?: string;
  email: string;
  phone_number?: string;
  failureReason?: string;
  cancellationReason?: string;

  amount: string;
  clientSecret?: string;
  paymentIntentId?: string;
  stripeStatus?: string;
  currency?: string;

  createdAt?: Date;
  updatedAt?: Date;
}
