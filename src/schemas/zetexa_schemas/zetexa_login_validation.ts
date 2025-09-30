import z from 'zod';

export const zetexa_login_schema = z.object({
  email: z
    .string('Email is required')
    .trim()
    .toLowerCase()
    .email('Invalid email address'),
  password: z
    .string('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .max(64, 'Password cannot exceed 64 characters'),
});

export const zetexa_order_schema = z.object({
  package_id: z.string().uuid('Invalid package_id format'),

  country: z.string().length(2, 'Country must be a 2-letter code'),

  first_name: z.string().min(1, 'First name is required'),

  last_name: z.string().min(1, 'Last name is required'),

  address: z.string().min(5, 'Address must be at least 5 characters'),

  state: z.string().optional(),
  city: z.string().optional(),

  pincode: z
    .string()
    .regex(/^\d{5,6}$/, 'Pincode must be 5–6 digits')
    .optional(),

  email: z.string().email('Invalid email address'),

  phone_number: z
    .string()
    .regex(/^\d{7,15}$/, 'Phone number must be 7–15 digits')
    .optional(),
});
