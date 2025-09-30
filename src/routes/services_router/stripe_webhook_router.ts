import express, { Router } from 'express';
import bodyParser from 'body-parser';
import { PaymentWebhookController } from '../../controllers/service_controller/stripe_controller/stripe_webhook_controller';

const router = Router();

router.post(
  '/payment_intent',
  // express.raw({ type: 'application/json' }),
  bodyParser.raw({ type: 'application/json' }),
  PaymentWebhookController.webhook_payment_intent
);

export default router;
