import { z } from 'zod';

export const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'GBP'] as const;

export const createPaymentIntentSchema = z.object({
  amount: z
    .number()
    .positive('Amount must be a positive number')
    .refine((val) => Number.isInteger(val * 100), {
      message: 'Amount can have at most 2 decimal places',
    })
    .min(0.5, 'Amount must be at least $0.50')
    .max(999_999.99, 'Amount cannot exceed $999,999.99'),

  currency: z
    .string()
    .length(3, 'Currency must be a 3-letter code')
    .transform((val) => val.toUpperCase())
    .refine((val) => SUPPORTED_CURRENCIES.includes(val as any), {
      message: `Currency must be one of: ${SUPPORTED_CURRENCIES.join(', ')}`,
    })
    .default('USD'),

  //   customerId: z.string().optional(),

  description: z
    .string()
    .max(1000, 'Description cannot exceed 1000 characters')
    .optional(),

  //   receiptEmail: z
  //     .string()
  //     .email('Receipt email must be a valid email address')
  //     .optional(),

  metadata: z
    .record(
      z.string(),
      z.string().max(500, 'Metadata values cannot exceed 500 characters')
    )
    .refine((obj) => Object.keys(obj).length <= 20, {
      message: 'Maximum 20 metadata fields allowed',
    })
    .default({}),
});

export const paymentIntentIdSchema = z.object({
  paymentIntentId: z
    .string()
    .regex(/^pi_[a-zA-Z0-9_]+$/, 'Invalid payment intent ID format')
    .nonempty('Payment Intent ID is required'),
});

export const updatePaymentIntentSchema = z.object({
  amount: z
    .number()
    .positive('Amount must be a positive number')
    .refine((val) => Number.isInteger(val * 100), {
      message: 'Amount can have at most 2 decimal places',
    })
    .min(0.5, 'Amount must be at least $0.50')
    .max(999_999.99, 'Amount cannot exceed $999,999.99')
    .optional(),

  description: z
    .string()
    .max(1000, 'Description cannot exceed 1000 characters')
    .optional(),

  metadata: z
    .record(
      z.string(),
      z.string().max(500, 'Metadata values cannot exceed 500 characters')
    )
    .refine((obj) => Object.keys(obj).length <= 20, {
      message: 'Maximum 20 metadata fields allowed',
    })
    .optional(),
});

export const createRefundSchema = z.object({
  paymentIntentId: z.string().nonempty('Payment Intent ID is required'),

  amount: z
    .number()
    .positive('Refund amount must be positive')
    .refine((val) => Number.isInteger(val * 100), {
      message: 'Amount can have at most 2 decimal places',
    })
    .optional(),

  reason: z
    .enum(['duplicate', 'fraudulent', 'requested_by_customer'])
    .default('requested_by_customer'),

  metadata: z
    .record(
      z.string(),
      z.string().max(500, 'Metadata values cannot exceed 500 characters')
    )
    .refine((obj) => Object.keys(obj).length <= 10, {
      message: 'Maximum 10 metadata fields allowed for refunds',
    })
    .default({}),
});

export const createCustomerSchema = z.object({
  email: z
    .string()
    .email('Please provide a valid email address')
    .nonempty('Email is required'),

  name: z
    .string()
    .min(2, 'Name must be at least 2 characters long')
    .max(100, 'Name must not exceed 100 characters')
    .nonempty('Name is required'),

  phone: z
    .string()
    .regex(
      /^\+?[1-9]\d{1,14}$/,
      'Please provide a valid phone number with country code'
    )
    .optional(),

  address: z
    .object({
      line1: z.string().nonempty('Address line1 is required'),
      line2: z.string().optional(),
      city: z.string().nonempty('City is required'),
      state: z.string().optional(),
      postalCode: z.string().nonempty('Postal code is required'),
      country: z
        .string()
        .length(2, 'Country must be a 2-letter code')
        .nonempty('Country is required'),
    })
    .optional(),

  metadata: z
    .record(
      z.string(),
      z.string().max(500, 'Metadata values cannot exceed 500 characters')
    )
    .refine((obj) => Object.keys(obj).length <= 20, {
      message: 'Maximum 20 metadata fields allowed',
    })
    .default({}),
});

export const createSubscriptionSchema = z.object({
  customerId: z.string().nonempty('Customer ID is required'),

  priceId: z.string().nonempty('Price ID is required'),

  trialDays: z
    .number()
    .int('Trial days must be a whole number')
    .min(0, 'Trial days cannot be negative')
    .max(365, 'Trial days cannot exceed 365 days')
    .optional(),

  couponId: z.string().optional(),

  paymentMethodId: z.string().optional(),

  metadata: z
    .record(
      z.string(),
      z.string().max(500, 'Metadata values cannot exceed 500 characters')
    )
    .refine((obj) => Object.keys(obj).length <= 20, {
      message: 'Maximum 20 metadata fields allowed',
    })
    .default({}),
});

export const cancelSubscriptionSchema = z.object({
  cancelAtPeriodEnd: z.boolean().default(true),

  cancellationReason: z
    .string()
    .max(500, 'Cancellation reason cannot exceed 500 characters')
    .optional(),
});
