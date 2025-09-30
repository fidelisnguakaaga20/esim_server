import mongoose, { Schema } from 'mongoose';
import type { Payment_Transaction_Type } from '../types/models_types/payment_transaction_model_types';

const Payment_Transaction_Schema = new Schema<Payment_Transaction_Type>(
  {
    package_id: { type: String, required: true, index: true },
    country: { type: String, required: true },
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    address: { type: String, required: true },
    state: { type: String },
    city: { type: String },
    pincode: { type: String },
    email: { type: String, required: true, index: true },
    phone_number: { type: String },
    failureReason: { type: String },
    cancellationReason: { type: String },

    amount: { type: String },
    currency: { type: String },
    clientSecret: { type: String },
    paymentIntentId: { type: String, index: true },
    stripeStatus: { type: String, default: 'pending' },
  },
  {
    timestamps: true,
    collection: 'payment_transaction',
  }
);

Payment_Transaction_Schema.index({ paymentIntentId: 1 });
Payment_Transaction_Schema.index({ zetexaOrderId: 1 });
Payment_Transaction_Schema.index({ email: 1 });
Payment_Transaction_Schema.index({ status: 1 });

const Payment_Transaction_Model = mongoose.model<Payment_Transaction_Type>(
  'payment_transaction',
  Payment_Transaction_Schema
);

export default Payment_Transaction_Model;
