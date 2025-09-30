import { PaymentService } from '../../../services/stripe_services/payment';
import type { Request, Response } from 'express';

export class PaymentController {
  static async createPaymentIntent(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const user_details = req.session.user;

      console.log(user_details, 'user_details');

      // Create payment intent using service
      const result = await PaymentService.createPaymentIntent({
        ...req.body,
        customerId: user_details?.id,
        receiptEmail: user_details?.email,
        first_name: user_details?.first_name,
        last_name: user_details?.last_name,
      });

      return res.json({ success: true, message: 'success', data: result });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Fail to create Payment Intents' });
    }
  }

  static async getPaymentIntent(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const { paymentIntentId } = req.params;

      const result = await PaymentService.getPaymentIntent(
        paymentIntentId || ''
      );

      return res.json({ success: true, message: 'success', data: result });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Fail to get Payment Intents' });
    }
  }

  static async updatePaymentIntent(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const { paymentIntentId } = req.params;
      const result = await PaymentService.updatePaymentIntent(
        paymentIntentId || '',
        req.body
      );

      return res.json({ success: true, message: 'success', data: result });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Fail to update Payment Intents' });
    }
  }

  static async cancelPaymentIntent(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const { paymentIntentId } = req.params;
      const result = await PaymentService.cancelPaymentIntent(
        paymentIntentId || ''
      );

      return res.json({ success: true, message: 'success', data: result });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Fail to cancel Payment Intents' });
    }
  }

  static async createRefund(req: Request, res: Response): Promise<Response> {
    try {
      const result = await PaymentService.createRefund(req.body);

      return res.json({ success: true, message: 'success', data: result });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Fail to refund Payment Intents' });
    }
  }
}
