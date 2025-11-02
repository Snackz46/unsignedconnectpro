
import { NextResponse } from 'next/server'
import { z } from '@/lib/z'
import { getSession } from '@/lib/auth'

const schema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters long.'),
  startAt: z.string().datetime(),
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

  const { title, startAt } = validation.data;
  const artistId = session.user.id;
  const roomId = `event_${artistId}_${Date.now()}`;

  try {
    // Mock implementation - simulate event creation
    const event = {
      id: `event_${Date.now()}`,
      title,
      startAt: new Date(startAt).toISOString(),
      artistId,
      roomId,
      status: 'scheduled',
      createdAt: new Date().toISOString(),
    };

    // Mock token - in a real app this would be from LiveKit
    const token = `mock_token_${Date.now()}`;

    console.log(`Live event created for user ${artistId}`, event);

    return NextResponse.json({ event, token });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create live event.' }, { status: 500 });
  }
}
