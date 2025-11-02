
import { NextResponse } from 'next/server'
import { z } from '@/lib/z'
import { getSession } from '@/lib/auth'
import { stripe, isStripeEnabled } from '@/lib/payments/stripe'

const schema = z.object({
  eventId: z.string().cuid(),
  amountCents: z.number().int().min(100), // Min $1 tip
})

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const body = await req.json();
  const validation = schema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json({ error: validation.error.issues }, { status: 400 });
  }

  const { eventId, amountCents } = validation.data;
  const { origin } = new URL(req.url);

  if (!isStripeEnabled) {
    console.log("Stripe mock mode: returning mock session ID for tip");
    return NextResponse.json({ sessionId: `mock_tip_cs_${Date.now()}` });
  }
  
  try {
    if (!stripe) {
      throw new Error('Stripe not configured');
    }
    
    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Tip for Event ${eventId}`,
            },
            unit_amount: amountCents,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/live?tip_success=true`,
      cancel_url: `${origin}/live`,
      metadata: {
        userId: session.user.id,
        eventId: eventId,
        type: 'tip'
      }
    });

    return NextResponse.json({ sessionId: stripeSession.id, url: stripeSession.url });
  } catch (error: any) {
    console.error("Stripe Error:", error.message);
    return NextResponse.json({ error: 'Failed to create checkout session for tip.' }, { status: 500 });
  }
}
