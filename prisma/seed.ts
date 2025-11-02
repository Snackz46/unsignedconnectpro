// Fix: Add triple-slash directive to include Node.js types for the 'process' global.
/// <reference types="node" />

import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log(`Start seeding ...`)
  
  const user = await prisma.user.upsert({
    where: { email: 'artist@unsigned.pro' },
    update: {},
    create: {
      email: 'artist@unsigned.pro',
      artistProfile: {
        create: {
          stageName: 'MC Seed',
          genres: ['lo-fi', 'hip-hop'],
          bio: 'Just a seed in the database, trying to grow.',
        },
      },
    },
  });

  console.log(`Created user with id: ${user.id}`)

  const event = await prisma.liveEvent.create({
    data: {
      title: 'Genesis Live Stream',
      artistId: user.id,
      startAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
      ticketPriceCents: 500,
      status: 'scheduled',
    }
  });

  console.log(`Created event with id: ${event.id}`)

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