import { z } from 'zod';

/**
 * 1️⃣ Forgot Password (request OTP)
 */
export const forgot_password_schema = z.object({
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Invalid email address'),
});

/**
 * 2️⃣ Verify OTP
 */
export const verify_OTP_schema = z.object({
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Invalid email address'),
  otp: z
    .string({ required_error: 'OTP is required' })
    .trim()
    .length(4, 'OTP must be exactly 4 digits')
    .regex(/^\d+$/, 'OTP must only contain numbers'),
});

/**
 * 3️⃣ Reset Password (after OTP is verified)
 * NOTE:
 * OTP is already verified in previous step.
 * So we DO NOT require otp or confirm_password here.
 */
export const reset_password_schema = z.object({
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Invalid email address'),
  password: z
    .string({ required_error: 'Password is required' })
    .min(8, 'Password must be at least 8 characters')
    .max(64, 'Password cannot exceed 64 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/\d/, 'Password must contain at least one number')
    .regex(
      /[@$!%*?&]/,
      'Password must contain at least one special character'
    ),
});