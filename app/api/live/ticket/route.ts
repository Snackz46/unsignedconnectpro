
import { NextResponse } from 'next/server'
import { z } from '@/lib/z'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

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
    return NextResponse.json({ error: validation.error.errors }, { status: 400 });
  }

  const { eventId, priceCents, stripePaymentId } = validation.data;
  const buyerUserId = session.user.id;
  
  try {
    // Check if event exists
    const event = await prisma.liveEvent.findUnique({ where: { id: eventId }});
    if (!event) {
        return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }
      
    const ticket = await prisma.ticket.create({
      data: {
        eventId,
        buyerUserId,
        priceCents,
        stripePaymentId,
      },
    });

    return NextResponse.json({ ticket });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create ticket.' }, { status: 500 });
  }
}
