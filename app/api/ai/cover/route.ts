
import { NextResponse } from 'next/server'
import { z } from '@/lib/z'
import { getSession } from '@/lib/auth'
import { generateCoverArt } from '@/lib/ai/imagen'
import { prisma } from '@/lib/prisma'

const schema = z.object({
  prompt: z.string().min(5, 'Prompt must be at least 5 characters long.'),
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

  const { prompt, trackId } = validation.data;

  try {
    const result = await generateCoverArt(prompt);

    await prisma.coverArt.create({
        data: {
            prompt,
            provider: 'imagen',
            status: result.status === 'mocked' ? 'mock_completed' : 'completed',
            trackId: trackId,
            styleTags: [], // Placeholder
        }
    })

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to generate cover art.' }, { status: 500 });
  }
}
