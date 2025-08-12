import crypto from 'crypto';
import type { Request, Response } from 'express';
import { UserModel } from '../../models/users';
import { StatusCodes } from 'http-status-codes';
import { otp_email_template } from '../../email_templates/otp_email_template';
import {
  generate_number_otp,
  otp_expired_min,
  otp_expired_time,
} from '../../utils/otp';
import { send_email_html } from '../../mail_controller/html_mail_controller';
import bcrypt from 'bcryptjs';

export const forgot_password = async (req: Request, res: Response) => {
  const { email } = req.body;

  try {
    const user: any = await UserModel.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Generate OTP
    const otp = await generate_number_otp();
    const otpExpiry = await otp_expired_time();

    // Optionally hash OTP for DB storage
    const hashedOtp = crypto.createHash('sha256').update(otp).digest('hex');

    user.otp = hashedOtp;
    user.otpExpiry = otpExpiry;
    user.otpVerified = false;
    await user.save();

    // Send OTP Email
    const html = await otp_email_template(
      user?.first_name,
      otp,
      otp_expired_min
    );
    await send_email_html(user.email, 'Your Password Reset OTP', html);

    return res.json({ message: 'OTP sent to your email' });
  } catch (error) {
    console.error('Forgot password error:', error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: 'Server error', error });
  }
};

export const verify_otp = async (req: Request, res: Response) => {
  const { email, otp } = req.body;

  try {
    const user: any = await UserModel.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.otpExpiry < new Date()) {
      return res.status(400).json({ message: 'OTP expired' });
    }

    const hashedOtp = crypto.createHash('sha256').update(otp).digest('hex');

    if (hashedOtp !== user.otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    user.otpVerified = true;
    await user.save();

    return res.json({ message: 'OTP verified successfully' });
  } catch (error) {
    console.error('Forgot password error:', error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: 'Server error', error });
  }
};

export const reset_password = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const user: any = await UserModel.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (!user.otpVerified) {
      return res.status(400).json({ message: 'OTP not verified' });
    }

    // Update password
    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;

    // Clear OTP
    user.otp = undefined;
    user.otpExpiry = undefined;
    user.otpVerified = false;

    await user.save();

    return res.json({ message: 'Password reset successful' });
  } catch (error) {
    console.error('Forgot password error:', error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: 'Server error', error });
  }
};
