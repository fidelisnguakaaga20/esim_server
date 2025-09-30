import Stripe from 'stripe';
import { configs } from '.';

const { STRIPE_SECRET_KEY } = configs;

if (!STRIPE_SECRET_KEY) throw new Error('STRIPE_SECRET_KEY must be provided');

export const stripe = new Stripe(STRIPE_SECRET_KEY, {
  typescript: true,
  timeout: 20000,
  maxNetworkRetries: 3,
  appInfo: {
    name: 'Stripe Payment Server',
    // version: '2.0.0',
    // url: 'https://github.com/yourusername/stripe-payment-server',
  },
});

export const toStripeAmount = (amountInDollars: number): number =>
  Math.round(amountInDollars * 100);

export const fromStripeAmount = (amountInCents: number): number =>
  Math.round((amountInCents / 100) * 100) / 100;
