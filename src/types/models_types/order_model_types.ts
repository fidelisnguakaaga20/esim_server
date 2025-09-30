import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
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

  clientSecret?: string;
  paymentIntentId?: string;

  // Zetexa order info
  amount?: string;
  grossAmount?: number;
  total?: number;
  currency?: string; // Zetexa returns currency too
  ekycLink?: string;
  ekycEmail?: string;

  message?: string;
  error_message?: string;

  order_id: string;
  zetexa_status: string;
  package_call: any;
  package_call_in_seconds: any;
  package_sms: any;
  validity: any;
  package_data: string;
  package_name: string;
  lpa_server: string;
  lpa_qr_code: string;
  iccid: string;
  msisdn: string;
  imsi_number: string;
  matchingID: string;
  puk_code: string;

  // Local metadata
  customerId?: string;
  status?: string; // local status: "pending", "paid", "kyc_pending", "completed"
  createdAt?: Date;
  updatedAt?: Date;
}
