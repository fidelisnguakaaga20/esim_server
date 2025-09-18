import { configs } from '../config';

const { COMPANY_NAME } = configs;

export const otp_email_template = (
  name: string,
  otp: string,
  expiryMinutes: string | number
) => `
<!DOCTYPE html>
<html lang="en" style="margin:0;padding:0;background-color:#f4f4f7;">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Your OTP Code</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family: 'Segoe UI', Tahoma, sans-serif; color: #333;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.05);">
    <tr>
      <td style="background-color:#4f46e5;padding:20px;text-align:center;">
        <h1 style="color:#ffffff;margin:0;font-size:24px;">🔐 OTP Verification</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:30px;">
        <p style="font-size:16px;margin-bottom:20px;">Hi <strong>${name}</strong>,</p>
        <p style="font-size:16px;margin-bottom:20px;">
          Please use the One-Time Password (OTP) below to proceed with your password reset request.
        </p>
        <p style="font-size:20px;font-weight:bold;letter-spacing:4px;text-align:center;margin:30px 0;padding:15px;background-color:#f3f4f6;border-radius:6px;color:#111;">
          ${otp}
        </p>
        <p style="font-size:15px;color:#555;margin-bottom:20px;text-align:center;">
          This OTP will expire in <strong>${expiryMinutes} minutes</strong>.  
          Do not share it with anyone for security reasons.
        </p>
        <p style="font-size:14px;color:#888;text-align:center;margin-top:40px;">
          If you didn’t request this, you can safely ignore this email.
        </p>
      </td>
    </tr>
    <tr>
      <td style="background-color:#f9fafb;padding:15px;text-align:center;font-size:12px;color:#999;">
        &copy; ${new Date().getFullYear()} ${COMPANY_NAME}. All rights reserved.
      </td>
    </tr>
  </table>
</body>
</html>
`;
