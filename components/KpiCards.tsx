
'use client'

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Ticket, DollarSign, Youtube } from 'lucide-react'

export default function KpiCards() {
  const [aiVideos, setAiVideos] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // For now, just show mock data
    // In the future, this would fetch from an API endpoint
    setAiVideos(0);
    setLoading(false);
  }, []);

  // Mock data for features not yet implemented
  const stats = [
    { title: 'AI Videos Generated', value: aiVideos, icon: Youtube },
    { title: 'Tips Received', value: '$0.00', icon: DollarSign },
    { title: 'Tickets Sold', value: 0, icon: Ticket },
  ];

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 bg-gray-700 rounded w-1/3 animate-pulse"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-gray-700 rounded w-1/2 animate-pulse"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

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
