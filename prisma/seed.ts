// Fix: Add triple-slash directive to include Node.js types for the 'process' global.
/// <reference types="node" />

import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log(`Start seeding ...`)
  
  // Create some example AI videos
  const video1 = await prisma.aiVideo.create({
    data: {
      prompt: 'A serene mountain landscape with flowing waterfalls',
      durationSec: 10,
      aspect: '16:9',
      status: 'completed',
      url: 'https://picsum.photos/seed/video1/1920/1080',
    }
  });

  const video2 = await prisma.aiVideo.create({
    data: {
      prompt: 'Abstract geometric patterns in vibrant colors',
      durationSec: 15,
      aspect: '1:1',
      status: 'completed', 
      url: 'https://picsum.photos/seed/video2/1080/1080',
    }
  });

  console.log(`Created AI videos with ids: ${video1.id}, ${video2.id}`)
  console.log(`Seeding finished.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })