
import { NextResponse } from 'next/server'
import { z } from '@/lib/z'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const schema = z.object({
  assetUrl: z.string().url('Must be a valid asset URL.'),
  provider: z.enum(['youtube', 'tiktok', 'instagram']),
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

  const { assetUrl, provider } = validation.data;

  if (provider !== 'youtube') {
    return NextResponse.json({ error: `Provider '${provider}' not implemented.` }, { status: 501 });
  }
  
  // Create a placeholder Asset record. In a real app, this would be created on upload.
  const asset = await prisma.asset.create({
      data: {
          ownerId: session.user.id,
          type: 'video',
          storagePath: assetUrl,
      }
  })

  // Create the distribution job
  const job = await prisma.distributionJob.create({
      data: {
          ownerId: session.user.id,
          assetId: asset.id,
          provider: provider,
          status: 'processing'
      }
  })
  
  // Stubbed YouTube distribution logic
  console.log(`Distributing asset ${asset.id} to YouTube for user ${session.user.id}`);
  
  // Simulate success and update job
  const externalId = `yt_mock_${Date.now()}`;
  await prisma.distributionJob.update({
      where: { id: job.id },
      data: { status: 'completed' }
  });

  return NextResponse.json({ status: "ok", externalId });
}
