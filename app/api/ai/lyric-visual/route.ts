
import { NextResponse } from 'next/server'
import { z } from '@/lib/z'
import { getSession } from '@/lib/auth'
import { generateLyricVisualPrompt } from '@/lib/ai/gemini'
import { prisma } from '@/lib/prisma'

const schema = z.object({
  lyrics: z.string().min(10, 'Lyrics must be at least 10 characters long.'),
  trackId: z.string().cuid().optional(),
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

  const { lyrics, trackId } = validation.data;

  try {
    const result = await generateLyricVisualPrompt(lyrics);
    
    // In a real app, you would save this job to the database
    // For now, we'll just log it
    console.log(`Lyric visual generated for user ${session.user.id}`, result);

    if (trackId) {
        await prisma.lyricVisual.create({
            data: {
                trackId: trackId,
                status: result.status === 'mocked' ? 'mock_completed' : 'completed'
            }
        })
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to generate lyric visual.' }, { status: 500 });
  }
}
