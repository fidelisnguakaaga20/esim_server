import { z } from 'zod';

export const forgot_password_schema = z.object({
  email: z
    .string('Email is required')
    .trim()
    .toLowerCase()
    .email('Invalid email address'),
});

export const verify_OTP_schema = z.object({
  email: z
    .string('Email is required')
    .trim()
    .toLowerCase()
    .email('Invalid email address'),
  otp: z
    .string('OTP is required')
    .trim()
    .length(4, 'OTP must be exactly 4 digits')
    .regex(/^\d+$/, 'OTP must only contain numbers'),
});

export const reset_password_schema = z
  .object({
    email: z
      .string('Email is required')
      .trim()
      .toLowerCase()
      .email('Invalid email address'),
    otp: z
      .string('OTP is required')
      .trim()
      .length(4, 'OTP must be exactly 4 digits')
      .regex(/^\d+$/, 'OTP must only contain numbers'),
    password: z
      .string('Password is required')
      .min(8, 'Password must be at least 8 characters')
      .max(64, 'Password cannot exceed 64 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/\d/, 'Password must contain at least one number')
      .regex(
        /[@$!%*?&]/,
        'Password must contain at least one special character'
      ),
    confirm_password: z.string('Confirm password is required'),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: 'Passwords must match',
    path: ['confirm_password'],
  });
