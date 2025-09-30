import { Router } from 'express';
import google_auth from './auth_router/google_auth';
import user_auth from './auth_router/user_auth';
import user_forgot_password from './auth_router/forgot_password_auth_router';
import zetexa_router from './services_router/zetexa_router';
import stripe_router from './services_router/stripe_router';
import payment_transaction_router from './order_payment_router/payment_transaction_router';

const router = Router();

router.use('/google_auth', google_auth);
router.use('/user_auth', user_auth);
router.use('/user_forgot_password', user_forgot_password);
router.use('/payment', payment_transaction_router);
router.use('/zetexa', zetexa_router);
router.use('/stripe', stripe_router);

export default router;
