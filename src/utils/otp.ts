import otpGenerator from 'otp-generator';

/**
 * Generate a 4-digit numeric OTP
 */
export const generate_number_otp = async (): Promise<string> => {
  return otpGenerator.generate(4, {
    digits: true,
    lowerCaseAlphabets: false,
    upperCaseAlphabets: false,
    specialChars: false,
  });
};

/**
 * Get OTP expiry timestamp (2 minutes from now)
 */
export const otp_expired_time = async (): Promise<Date> => {
  return new Date(Date.now() + 2 * 60 * 1000); // 2 minutes
};

export const otp_expired_min = 2;
