
import { NextResponse } from 'next/server'
import { z } from '@/lib/z'
import { getSession } from '@/lib/auth'
import { generateAiVideo } from '@/lib/ai/veo'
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
    return NextResponse.json({ error: validation.error.issues }, { status: 400 });
  }

  const { prompt, trackId } = validation.data;

  try {
    const result = await generateAiVideo(prompt);

    await prisma.aiVideo.create({
        data: {
            prompt,
            durationSec: 5, // Default duration
            aspect: '16:9', // Default aspect ratio
            providerId: result.jobId,
            status: result.status === 'mocked' ? 'mock_completed' : 'queued',
            url: result.assetUrl,
        }
    })

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to generate AI video.' }, { status: 500 });
  }
}
