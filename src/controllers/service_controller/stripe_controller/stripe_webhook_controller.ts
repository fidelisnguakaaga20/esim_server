import { PaymentService } from '../../../services/stripe_services/payment';
import type { Request, Response } from 'express';
import { WebhookService } from '../../../services/stripe_services/webhook';

export class PaymentWebhookController {
  static async webhook_payment_intent(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      await WebhookService.handleStripeEvent(req);

      return res.json({ success: true, message: 'success' });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Fail to create Payment Intents' });
    }
  }
}
