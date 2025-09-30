import mongoose, { Schema } from 'mongoose';
import type { IOrder } from '../types/models_types/order_model_types';

const OrderSchema: Schema = new Schema<IOrder>(
  {
    package_id: { type: String, required: true },
    country: { type: String, required: true },
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    address: { type: String, required: true },
    state: { type: String },
    city: { type: String },
    pincode: { type: String },
    email: { type: String, required: true },
    phone_number: { type: String },

    clientSecret: { type: String },
    paymentIntentId: { type: String, index: true },

    // Zetexa order info
    amount: { type: String },
    grossAmount: { type: Number },
    total: { type: Number },
    currency: { type: String },
    ekycLink: { type: String },
    ekycEmail: { type: String },

    message: { type: String },
    error_message: { type: String },

    order_id: { type: String, required: true, unique: true },
    zetexa_status: { type: String, default: 'pending' },
    package_call: { type: Schema.Types.Mixed },
    package_call_in_seconds: { type: Schema.Types.Mixed },
    package_sms: { type: Schema.Types.Mixed },
    validity: { type: Schema.Types.Mixed },
    package_data: { type: String },
    package_name: { type: String },
    lpa_server: { type: String },
    lpa_qr_code: { type: String },
    iccid: { type: String },
    msisdn: { type: String },
    imsi_number: { type: String },
    matchingID: { type: String },
    puk_code: { type: String },

    // Local metadata
    customerId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

const Orders_Model = mongoose.model<IOrder>('Order', OrderSchema);

export default Orders_Model;
