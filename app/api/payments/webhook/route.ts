
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { stripe } from '@/lib/payments/stripe'

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

export async function POST(req: Request) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get('stripe-signature') as string;

  if (!webhookSecret) {
    console.warn("Stripe webhook secret not set. Skipping validation. THIS IS NOT SAFE FOR PRODUCTION.");
    return new NextResponse(null, { status: 200 });
  }

  let event: Stripe.Event;

  try {
    if (!stripe) {
      throw new Error('Stripe not configured');
    }
    
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object as Stripe.Checkout.Session;
      const { userId, eventId, type } = session.metadata || {};
      
      if (!userId || !eventId) {
          console.error("Webhook Error: Missing metadata on checkout session", session.id);
          break;
      }
      
      // Mock implementation - log payment completion
      if (type === 'ticket_purchase') {
          console.log(`Ticket purchase completed for user ${userId} for event ${eventId}, amount: ${session.amount_total}`);
      } else if (type === 'tip') {
          console.log(`Tip completed from user ${userId} for event ${eventId}, amount: ${session.amount_total}`);
      }
      break;
    
    // ... handle other event types
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return new NextResponse(null, { status: 200 });
}
