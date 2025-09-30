import { Router } from 'express';
import { PaymentController } from '../../controllers/service_controller/stripe_controller/stripe_payment_controller';
import { validate } from '../../middle_ware/zod_validation';
import {
  createPaymentIntentSchema,
  createRefundSchema,
  paymentIntentIdSchema,
  updatePaymentIntentSchema,
} from '../../schemas/stipe_schemas/stripe_payment_schema';
import { sessionAuth } from '../../middle_ware/session_middle_ware';

const router = Router();

router.post(
  '/create_payment_intent',
  sessionAuth,
  validate(createPaymentIntentSchema),
  PaymentController.createPaymentIntent
);
router.get(
  '/payment-intent/:paymentIntentId',
  sessionAuth,
  validate(paymentIntentIdSchema),
  PaymentController.getPaymentIntent
);
router.patch(
  '/payment-intent/:paymentIntentId',
  sessionAuth,
  validate(paymentIntentIdSchema),
  validate(updatePaymentIntentSchema),
  PaymentController.updatePaymentIntent
);
router.delete(
  '/payment-intent/:paymentIntentId',
  sessionAuth,
  validate(paymentIntentIdSchema),
  PaymentController.cancelPaymentIntent
);

router.post(
  '/create-refund',
  sessionAuth,
  validate(createRefundSchema),
  PaymentController.createRefund
);

export default router;
