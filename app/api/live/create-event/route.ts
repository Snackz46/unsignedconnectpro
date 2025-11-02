
import { NextResponse } from 'next/server'
import { z } from '@/lib/z'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getLiveKitToken } from '@/lib/livekit'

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
    return NextResponse.json({ error: validation.error.errors }, { status: 400 });
  }

  const { title, startAt } = validation.data;
  const artistId = session.user.id;
  const roomId = `event_${artistId}_${Date.now()}`;

  try {
    const event = await prisma.liveEvent.create({
      data: {
        title,
        startAt: new Date(startAt),
        artistId,
        roomId,
        status: 'scheduled',
      },
    });

    const artistProfile = await prisma.artistProfile.findUnique({ where: { userId: artistId } });
    const participantName = artistProfile?.stageName || session.user.email!;
    
    const token = getLiveKitToken(roomId, participantName);

    return NextResponse.json({ event, token });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create live event.' }, { status: 500 });
  }
}
