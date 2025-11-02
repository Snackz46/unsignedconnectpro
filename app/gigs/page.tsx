
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

const sampleGigs = [
    { id: 'evt_1', title: 'Genesis Live Stream', artist: 'MC Seed', price: 500, date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) }
];

export default function GigsPage() {
    const [loading, setLoading] = useState<string | null>(null);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState('');

    const handleBuyTicket = async (eventId: string, priceCents: number) => {
        setLoading(eventId);
        setError('');
        setResult(null);

        const response = await fetch('/api/payments/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ eventId, priceCents, quantity: 1 }),
        });

        const data = await response.json();
        if (response.ok) {
            if (data.url) {
                window.location.href = data.url;
            } else {
                setResult(data);
            }
        } else {
            setError(data.error || 'Failed to create checkout session');
        }
        setLoading(null);
    }
    
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Upcoming Gigs</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sampleGigs.map(gig => (
              <Card key={gig.id}>
                  <CardHeader>
                      <CardTitle>{gig.title}</CardTitle>
                      <CardDescription>{gig.artist} - {gig.date.toLocaleDateString()}</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <Button className="w-full" onClick={() => handleBuyTicket(gig.id, gig.price)} disabled={loading === gig.id}>
                        {loading === gig.id ? 'Processing...' : `Buy Ticket - $${(gig.price / 100).toFixed(2)}`}
                      </Button>
                  </CardContent>
              </Card>
          ))}
      </div>
       {error && <p className="mt-4 text-red-500">{error}</p>}
       {result && (
        <div className="mt-4 p-4 bg-secondary rounded-md space-y-2">
          <h3 className="font-semibold">Mock Checkout Created</h3>
          <p className="text-sm">This is a mock response because Stripe keys are not configured.</p>
          <p className="text-sm"><strong>Session ID:</strong> {result.sessionId}</p>
        </div>
      )}
    </div>
  );
}
