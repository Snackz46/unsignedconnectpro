'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
// Fix: Import React to use types like React.FormEvent.
import React, { useState } from "react";

export default function LivePage() {
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const response = await fetch('/api/live/create-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, startAt: new Date(startTime).toISOString() }),
    });

    const data = await response.json();
    if (response.ok) {
      setResult(data);
    } else {
      setError(data.error || 'Failed to create event');
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Live Events</h1>
      <Card>
        <CardHeader>
          <CardTitle>Create a New Live Event</CardTitle>
          <CardDescription>Schedule a new live stream for your fans.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            <Input
              placeholder="Event Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <Input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
            <Button type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Event'}
            </Button>
          </form>
          {error && <p className="mt-4 text-red-500">{error}</p>}
          {result && (
            <div className="mt-4 p-4 bg-secondary rounded-md space-y-2">
              <h3 className="font-semibold">Event Created!</h3>
              <p className="text-sm"><strong>Event ID:</strong> {result.event.id}</p>
              <p className="text-sm"><strong>Room ID:</strong> {result.event.roomId}</p>
              <p className="text-sm"><strong>Join Token:</strong> <code className="text-xs bg-muted p-1 rounded">{result.token}</code></p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}