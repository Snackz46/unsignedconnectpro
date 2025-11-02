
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

  // Get AI videos created by this user
  const aiVideos = await prisma.aiVideo.count({
    where: {
      // For now, since we don't have user tracking in AiVideo model
      // We'll show total count as placeholder
    },
  });

  // Mock data for features not yet implemented
  const stats = [
    { title: 'AI Videos Generated', value: aiVideos, icon: Youtube },
    { title: 'Tips Received', value: '$0.00', icon: DollarSign },
    { title: 'Tickets Sold', value: 0, icon: Ticket },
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
