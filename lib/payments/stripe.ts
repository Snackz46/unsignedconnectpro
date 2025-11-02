
import Stripe from 'stripe';

export const isStripeEnabled = !!process.env.STRIPE_SECRET_KEY;

export const stripe = isStripeEnabled 
  ? new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2025-10-29.clover',
      typescript: true,
    })
  : null;
