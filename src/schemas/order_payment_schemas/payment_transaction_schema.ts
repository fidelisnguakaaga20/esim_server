import { z } from 'zod';

export const paymentTransactionSchema = z.object({
  package_id: z.string().min(1, { message: 'package_id is required' }),
  country: z.string().min(1, { message: 'country is required' }),
  first_name: z.string().min(1, { message: 'first_name is required' }),
  last_name: z.string().min(1, { message: 'last_name is required' }),
  address: z.string().min(1, { message: 'address is required' }),

  // optional fields
  state: z.string().optional(),
  city: z.string().optional(),
  pincode: z.string().optional(),

  email: z.string().email({ message: 'Invalid email address' }),
  // phone_number: relax format but enforce reasonable length
  phone_number: z
    .string()
    .min(6, { message: 'phone_number too short' })
    .max(20, { message: 'phone_number too long' }),

  // amount kept as string (as in your interface). Validate numeric string with up to 2 decimal places.
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    message: 'amount must be a numeric string (e.g. "12.50")',
  }),

  clientSecret: z.string().optional(),
  paymentIntentId: z.string().optional(),
  stripeStatus: z.string().optional(),
  currency: z.string().optional(),

  // createdAt / updatedAt: accept Date objects or ISO strings -> coerce to Date
  createdAt: z
    .preprocess((val) => {
      if (typeof val === 'string' || val instanceof Date)
        return new Date(val as any);
      return val;
    }, z.date())
    .optional(),

  updatedAt: z
    .preprocess((val) => {
      if (typeof val === 'string' || val instanceof Date)
        return new Date(val as any);
      return val;
    }, z.date())
    .optional(),
});
