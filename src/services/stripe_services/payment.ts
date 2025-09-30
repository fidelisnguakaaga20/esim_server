import type Stripe from 'stripe';
import { fromStripeAmount, stripe, toStripeAmount } from '../../config/stipe';
import type {
  CreatePaymentIntentRequest,
  CreatePaymentIntentResponse,
  CreateRefundRequest,
  PaymentIntentDetails,
  RefundResponse,
  UpdatePaymentIntentRequest,
} from '../../types/configs_types/stripe_types';
import type {
  CreateCustomerRequest,
  CustomerResponse,
} from '../../types/configs_types/customer_stripe_types';
import Payment_Transaction_Model from '../../models/payment_transaction';

export class PaymentService {
  static async createPaymentIntent(
    data: CreatePaymentIntentRequest
  ): Promise<CreatePaymentIntentResponse> {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: toStripeAmount(data.amount),
        currency: (data.currency || 'USD').toLowerCase(),
        // customer: data.customerId || '',
        description: data.description || '',
        // receipt_email: data.receiptEmail || '',
        metadata: {
          ...data.metadata,
          created_at: new Date().toISOString(),
          amount_dollars: data.amount.toString(),
          email: data.receiptEmail?.toString() || '',
          customerId: data.customerId?.toString() || '',
          package_id: data?.package_id?.toString() || '',
          country: data?.country?.toString() || '',
          first_name: data?.first_name?.toString() || '',
          last_name: data?.last_name?.toString() || '',
          address: data?.address?.toString() || '',
          state: data?.state?.toString() || '',
          city: data?.city?.toString() || '',
          pincode: data?.pincode?.toString() || '',
          phone_number: data?.phone_number?.toString() || '',
          currency: (data.currency || 'USD').toLowerCase(),
        },
        automatic_payment_methods: {
          enabled: true,
        },
        // Enable payment method collection for future use
        // setup_future_usage: data.customerId ? 'on_session' : 'off_session',
      });

      const response: CreatePaymentIntentResponse = {
        clientSecret: paymentIntent.client_secret!,
        paymentIntentId: paymentIntent.id,
        amount: fromStripeAmount(paymentIntent.amount),
        currency: paymentIntent.currency.toUpperCase(),
        status: paymentIntent.status,
      };

      const payload = {
        package_id: data?.package_id?.toString() || '',
        country: data?.country?.toString() || '',
        first_name: data?.first_name?.toString() || '',
        last_name: data?.last_name?.toString() || '',
        address: data?.address?.toString() || '',
        state: data?.state?.toString() || '',
        city: data?.city?.toString() || '',
        pincode: data?.pincode?.toString() || '',
        phone_number: data?.phone_number?.toString() || '',
        email: data.receiptEmail?.toString() || '',
        amount: data.amount.toString(),
        currency: (data.currency || 'USD').toLowerCase(),
        clientSecret: paymentIntent.client_secret!,
        paymentIntentId: paymentIntent.id,
        stripeStatus: 'pending',
      };

      await Payment_Transaction_Model.create(payload);

      return response;
    } catch (error) {
      throw new Error(
        `Payment intent creation failed: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }

  static async getPaymentIntent(paymentIntentId: string): Promise<any> {
    try {
      const paymentIntent = await stripe.paymentIntents.retrieve(
        paymentIntentId,
        {
          expand: ['charges.data'],
        }
      );

      return paymentIntent;
    } catch (error) {
      throw new Error(
        `Failed to retrieve payment intent: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }

  static async updatePaymentIntent(
    paymentIntentId: string,
    updateData: UpdatePaymentIntentRequest
  ): Promise<Partial<PaymentIntentDetails>> {
    try {
      const updatePayload: Stripe.PaymentIntentUpdateParams = {};

      if (updateData.amount !== undefined) {
        updatePayload.amount = toStripeAmount(updateData.amount);
      }

      if (updateData.description !== undefined) {
        updatePayload.description = updateData.description;
      }

      if (updateData.metadata !== undefined) {
        updatePayload.metadata = {
          ...updateData.metadata,
          updated_at: new Date().toISOString(),
        };
      }

      const paymentIntent = await stripe.paymentIntents.update(
        paymentIntentId,
        updatePayload
      );

      const response = {
        id: paymentIntent.id,
        status: paymentIntent.status,
        amount: fromStripeAmount(paymentIntent.amount),
        currency: paymentIntent.currency.toUpperCase(),
        description: paymentIntent.description || '',
      };

      return response;
    } catch (error) {
      throw new Error(
        `Payment update failed: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }

  static async cancelPaymentIntent(
    paymentIntentId: string
  ): Promise<{ id: string; status: string; canceledAt: string }> {
    try {
      const paymentIntent = await stripe.paymentIntents.cancel(paymentIntentId);

      const response = {
        id: paymentIntent.id,
        status: paymentIntent.status,
        canceledAt: new Date().toISOString(),
      };

      return response;
    } catch (error) {
      throw new Error(
        `Payment cancellation failed: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }

  static async createRefund(
    data: CreateRefundRequest
  ): Promise<RefundResponse> {
    try {
      const refundData: Stripe.RefundCreateParams = {
        payment_intent: data.paymentIntentId,
        reason: data.reason || 'requested_by_customer',
        metadata: {
          ...data.metadata,
          refunded_at: new Date().toISOString(),
        },
      };

      // Add amount if partial refund
      if (data.amount !== undefined) {
        refundData.amount = toStripeAmount(data.amount);
      }

      const refund = await stripe.refunds.create(refundData);

      const response: RefundResponse = {
        refundId: refund.id,
        amount: fromStripeAmount(refund.amount),
        currency: refund.currency.toUpperCase(),
        status: refund.status,
        reason: refund.reason || 'requested_by_customer',
        created: new Date(refund.created * 1000).toISOString(),
        receiptNumber: refund.receipt_number || '',
      };

      return response;
    } catch (error) {
      throw new Error(
        `Refund creation failed: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }

  static async createCustomer(
    data: CreateCustomerRequest
  ): Promise<CustomerResponse> {
    try {
      const customer = await stripe.customers.create({
        email: data.email || '',
        name: data.name || '',
        phone: data.phone || '',
        address: data.address || undefined,
        metadata: {
          ...data.metadata,
          created_at: new Date().toISOString(),
        },
      });

      const response: CustomerResponse = {
        customerId: customer.id,
        email: customer.email!,
        name: customer.name!,
        phone: customer.phone || '',
        address: customer.address || undefined,
        created: new Date(customer.created * 1000).toISOString(),
        metadata: customer.metadata,
        defaultPaymentMethod: (customer.default_source as string) || undefined,
      };

      return response;
    } catch (error) {
      throw new Error(
        `Customer creation failed: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }
}
