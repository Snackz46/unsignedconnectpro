
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { stripe } from '@/lib/payments/stripe'
import { prisma } from '@/lib/prisma'

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

export async function POST(req: Request) {
  const body = await req.text();
  const signature = headers().get('stripe-signature') as string;

  if (!webhookSecret) {
    console.warn("Stripe webhook secret not set. Skipping validation. THIS IS NOT SAFE FOR PRODUCTION.");
    return new NextResponse(null, { status: 200 });
  }

  let event: Stripe.Event;

  try {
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
      
      if (type === 'ticket_purchase') {
          await prisma.ticket.create({
              data: {
                  eventId: eventId,
                  buyerUserId: userId,
                  priceCents: session.amount_total || 0,
                  stripePaymentId: session.payment_intent as string,
              }
          });
          console.log(`Ticket created for user ${userId} for event ${eventId}`);
      } else if (type === 'tip') {
          await prisma.tip.create({
              data: {
                  eventId: eventId,
                  fromUserId: userId,
                  amountCents: session.amount_total || 0,
                  stripePaymentId: session.payment_intent as string,
              }
          });
          console.log(`Tip recorded from user ${userId} for event ${eventId}`);
      }
      break;
    
    // ... handle other event types
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return new NextResponse(null, { status: 200 });
}
