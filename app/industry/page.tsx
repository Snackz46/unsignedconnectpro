'use client'
// Fix: Import React to use types like React.FormEvent.
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';

type ApiEndpoint = '/api/ai/cover' | '/api/ai/lyric-visual' | '/api/ai/video' | '/api/distribute';

interface ApiResponse {
  status: string;
  [key: string]: any;
}

function AiToolCard({ title, description, endpoint, fields, buttonText }: { title: string, description: string, endpoint: ApiEndpoint, fields: {name: string, placeholder: string, type: 'input' | 'textarea'}[], buttonText: string }) {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<ApiResponse | null>(null);
    const [error, setError] = useState('');
    const [formState, setFormState] = useState<Record<string, string>>({});

    const handleInputChange = (name: string, value: string) => {
        setFormState(prev => ({ ...prev, [name]: value }));
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formState),
            });
            const data: ApiResponse = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'An error occurred');
            }
            setResult(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {fields.map(field => field.type === 'input' ? (
                        <Input key={field.name} name={field.name} placeholder={field.placeholder} required onChange={e => handleInputChange(e.target.name, e.target.value)} />
                    ) : (
                        <Textarea key={field.name} name={field.name} placeholder={field.placeholder} required onChange={e => handleInputChange(e.target.name, e.target.value)} />
                    ))}
                    <Button type="submit" disabled={loading}>{loading ? 'Generating...' : buttonText}</Button>
                </form>
                {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
                {result && (
                    <div className="mt-4 p-3 bg-secondary rounded-md text-sm">
                        <p className="font-bold">Status: <span className="font-normal capitalize">{result.status}</span></p>
                        <pre className="mt-2 whitespace-pre-wrap text-xs bg-muted p-2 rounded"><code>{JSON.stringify(result, null, 2)}</code></pre>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

export default function IndustryPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Industry AI & Distribution</h1>
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <AiToolCard 
          title="Generate Cover Art" 
          description="Use AI to create stunning cover art from a text prompt."
          endpoint="/api/ai/cover"
          fields={[{ name: 'prompt', placeholder: 'e.g., A melancholic robot in a neon-lit alley', type: 'textarea' }]}
          buttonText="Generate Art"
        />
        <AiToolCard 
          title="Generate Lyric Visual" 
          description="Create a visual concept for a lyric video."
          endpoint="/api/ai/lyric-visual"
          fields={[{ name: 'lyrics', placeholder: 'Enter your song lyrics here...', type: 'textarea' }]}
          buttonText="Generate Visual"
        />
        <AiToolCard 
          title="Generate AI Video" 
          description="Create a short music video clip from a prompt."
          endpoint="/api/ai/video"
          fields={[{ name: 'prompt', placeholder: 'e.g., An astronaut riding a horse on the moon, cinematic', type: 'textarea' }]}
          buttonText="Generate Video"
        />
        <AiToolCard 
          title="Distribute to YouTube" 
          description="Upload an asset to your YouTube channel (mock)."
          endpoint="/api/distribute"
          fields={[
              { name: 'assetUrl', placeholder: 'e.g., /storage/v1/object/public/assets/my-video.mp4', type: 'input' },
              { name: 'provider', placeholder: 'youtube', type: 'input' }
          ]}
          buttonText="Distribute"
        />
      </div>
    </div>
  );
}