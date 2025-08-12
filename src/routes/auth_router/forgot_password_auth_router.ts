import { Router } from 'express';
import { validate } from '../../middle_ware/zod_validation';
import {
  forgot_password_schema,
  reset_password_schema,
  verify_OTP_schema,
} from '../../schemas/auth_schemas/forgot_password_schemas';
import {
  forgot_password,
  reset_password,
  verify_otp,
} from '../../controllers/auth_controller/forgot_pasword_auth_controller';

const router = Router();

router.post(
  '/forgot-password',
  validate(forgot_password_schema),
  forgot_password
);
router.post('/verify-otp', validate(verify_OTP_schema), verify_otp);
router.post('/reset-password', validate(reset_password_schema), reset_password);

export default router;
