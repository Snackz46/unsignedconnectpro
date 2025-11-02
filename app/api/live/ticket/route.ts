
import { NextResponse } from 'next/server'
import { z } from '@/lib/z'
import { getSession } from '@/lib/auth'

const schema = z.object({
  eventId: z.string().cuid(),
  priceCents: z.number().int().positive(),
  stripePaymentId: z.string().optional(),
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

  const { eventId, priceCents, stripePaymentId } = validation.data;
  const buyerUserId = session.user.id;
  
  try {
    // Mock implementation - simulate ticket creation
    const ticket = {
      id: `ticket_${Date.now()}`,
      eventId,
      buyerUserId,
      priceCents,
      stripePaymentId,
      createdAt: new Date().toISOString(),
    };

    console.log(`Ticket created for user ${buyerUserId}`, ticket);

    return NextResponse.json({ ticket });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create ticket.' }, { status: 500 });
  }
}
