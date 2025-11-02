
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Ticket, DollarSign, Youtube } from 'lucide-react'
import 'server-only'

export default async function KpiCards() {
  const session = await getSession();
  if (!session?.user) {
    return null;
  }
  const userId = session.user.id;

  const [ticketsSold, tipsReceived, distributionJobs] = await Promise.all([
    prisma.ticket.count({
      where: {
        event: {
          artistId: userId,
        },
      },
    }),
    prisma.tip.aggregate({
      _sum: {
        amountCents: true,
      },
      where: {
        event: {
          artistId: userId,
        },
      },
    }),
    prisma.distributionJob.count({
      where: {
        ownerId: userId,
      },
    }),
  ]);

  const totalTips = tipsReceived._sum.amountCents || 0;

  const stats = [
    { title: 'Tickets Sold', value: ticketsSold, icon: Ticket },
    { title: 'Tips Received', value: `$${(totalTips / 100).toFixed(2)}`, icon: DollarSign },
    { title: 'Distribution Jobs', value: distributionJobs, icon: Youtube },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
