import { Router } from 'express';
import google_auth from './auth_router/google_auth';
import user_auth from './auth_router/user_auth';
import user_forgot_password from './auth_router/forgot_password_auth_router';

const router = Router();

router.use('/google_auth', google_auth);
router.use('/user_auth', user_auth);
router.use('/user_forgot_password', user_forgot_password);

export default router;
