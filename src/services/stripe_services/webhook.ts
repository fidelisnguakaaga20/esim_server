import type Stripe from 'stripe';
import type { Request } from 'express';
import { fromStripeAmount, stripe } from '../../config/stipe';
import { configs } from '../../config';
import { ZetexaService } from '../zetexa_service';
import { getCreds } from '../../utils/get_cred';
import type { ZetexaOrderRequest } from '../../types/configs_types/zetexa_types';
import Payment_Transaction_Model from '../../models/payment_transaction';
import Orders_Model from '../../models/orders';

const { STRIPE_WEBHOOK_SECRET } = configs;

const zetexaService = new ZetexaService();

export class WebhookService {
  static async handleStripeEvent(req: Request): Promise<void> {
    const sig = req.headers['stripe-signature'];
    if (!sig) throw new Error('Missing Stripe signature');

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        STRIPE_WEBHOOK_SECRET!
      );
    } catch (err: any) {
      throw new Error('Invalid Stripe signature');
    }

    switch (event.type) {
      case 'payment_intent.succeeded': {
        const pi = event.data.object as Stripe.PaymentIntent;

        try {
          console.log(pi, 'pi____pi');

          await Payment_Transaction_Model.findOneAndUpdate(
            { paymentIntentId: pi.id },
            {
              $set: {
                stripeStatus: 'completed',
              },
            },
            { new: true }
          );

          const creds = getCreds();

          const order_payload: ZetexaOrderRequest = {
            package_id: pi.metadata.package_id || '',
            country: pi.metadata.country || '',
            first_name: pi.metadata.first_name || '',
            last_name: pi.metadata.last_name || '',
            email: pi.metadata.email || '',
            address: pi.metadata.address || '',
            state: pi.metadata.state,
            city: pi.metadata.city,
            // pincode: pi.metadata.pincode,
            phone_number: pi.metadata.phone_number,
            // amount: fromStripeAmount(pi.amount),
            // currency: pi.currency.toUpperCase(),
            // paymentIntentId: pi.id,
            // status: 'paid',
          };

          const amount = pi.metadata.amount_dollars || 0;

          console.log(amount, 'amount', 'order__order');

          const balance = await zetexaService.resellerBalance(creds);

          console.log(balance, 'balance___balance');

          if (Number(amount) > Number(balance?.balance)) {
            throw new Error(
              'Insufficient Balance in the reseller wallet to carry out this order.'
            );
          }

          console.log(balance, 'balance', 'order__order');

          // Create order in DB after successful payment
          const order = await zetexaService.createOrder(creds, order_payload);
          console.log(order, 'order__ordersssss');

          // Creating DB order
          const details_payload = {
            ...order_payload,
            paymentIntentId: pi.id,
            clientSecret: pi.client_secret,
            amount: fromStripeAmount(pi.amount),
            grossAmount: order.gross_amount,
            total: order.total,
            currency: pi.currency.toUpperCase(),
            order_id: order.order_id,
            zetexa_status: order.status,
            package_call: order?.sims?.package_call,
            package_call_in_seconds: order?.sims?.package_call_in_seconds,
            package_sms: order?.sims?.package_sms,
            validity: order?.sims?.perioddays,
            package_data: order?.sims?.package_data,
            package_name: order?.sims?.package_name,
            lpa_server: order?.sims?.lpa_server,
            lpa_qr_code: order?.sims?.lpa_qr_code,
            iccid: order?.sims?.iccid,
            msisdn: order?.sims?.msisdn,
            smdpAddress: order?.sims?.smdpAddress,
            matchingID: order?.sims?.matchingID,
            puk_code: order?.sims?.puk_code,
          };

          const load = await Orders_Model.create(details_payload);

          console.log(load, 'notice the works');
        } catch (error) {
          console.log(error, 'finished work');

          await Payment_Transaction_Model.findOneAndUpdate(
            { paymentIntentId: pi.id },
            {
              $set: {
                stripeStatus: 'failed',
                failureReason: error || 'unknown',
              },
            },
            { new: true }
          );

          // ⚠️ Important: don’t throw "Invalid signature" here
          // This error is application-level, not webhook verification
          throw new Error('Failed to process payment_intent.succeeded event');
        }

        break;
      }

      case 'payment_intent.payment_failed': {
        const pi = event.data.object as Stripe.PaymentIntent;

        await Payment_Transaction_Model.findOneAndUpdate(
          { paymentIntentId: pi.id },
          {
            $set: {
              stripeStatus: 'failed',
              failureReason: pi.last_payment_error?.message || 'unknown',
            },
          },
          { new: true }
        );

        break;
      }

      case 'payment_intent.canceled': {
        const pi = event.data.object as Stripe.PaymentIntent;

        await Payment_Transaction_Model.findOneAndUpdate(
          { paymentIntentId: pi.id },
          {
            $set: {
              stripeStatus: 'canceled',
              cancellationReason: pi.cancellation_reason ?? null, // save reason if available
            },
          },
          { new: true }
        );

        break;
      }

      default:
        '';
    }
  }
}
