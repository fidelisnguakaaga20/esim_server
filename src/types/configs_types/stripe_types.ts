import type Stripe from 'stripe';

// Payment Intent Types
export interface CreatePaymentIntentRequest {
  amount: number; // Amount in dollars (e.g., 29.99)
  currency?: string;
  metadata?: Record<string, string>;
  customerId?: string;
  description?: string;
  receiptEmail?: string;
  package_id?: string;
  country?: string;
  first_name?: string;
  last_name?: string;
  address?: string;
  state?: string;
  city?: string;
  pincode?: string;
  phone_number?: string;
}

export interface CreatePaymentIntentResponse {
  clientSecret: string;
  paymentIntentId: string;
  amount: number;
  currency: string;
  status: Stripe.PaymentIntent.Status;
}

export interface UpdatePaymentIntentRequest {
  amount?: number;
  metadata?: Record<string, string>;
  description?: string;
}

export interface PaymentIntentDetails {
  id: string;
  status: Stripe.PaymentIntent.Status;
  amount: number; // Amount in dollars
  currency: string;
  created?: string; // ISO date string
  description?: string;
  receiptEmail?: string;
  metadata?: Record<string, string>;
  charges?: PaymentCharge[];
}

export interface PaymentCharge {
  id: string;
  status: string;
  amount: number; // Amount in dollars
  created: string; // ISO date string
  receiptUrl?: string;
  failureMessage?: string;
}

// Refund Types
export interface CreateRefundRequest {
  paymentIntentId: string;
  amount?: number; // Partial refund amount in dollars
  reason?: 'duplicate' | 'fraudulent' | 'requested_by_customer';
  metadata?: Record<string, string>;
}

export interface RefundResponse {
  refundId: string;
  amount: number; // Amount in dollars
  currency: string;
  status: any;
  reason: string;
  created: string; // ISO date string
  receiptNumber?: string;
}

// Payment Method Types
export interface PaymentMethodInfo {
  id: string;
  type: string;
  card?: {
    brand: string;
    last4: string;
    expMonth: number;
    expYear: number;
    country?: string;
    funding?: string;
  };
  created: string; // ISO date string
}

export interface PaymentMethodsResponse {
  paymentMethods: PaymentMethodInfo[];
  hasMore: boolean;
  totalCount: number;
}
