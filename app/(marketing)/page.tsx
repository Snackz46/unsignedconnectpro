'use client'
// Fix: Import React to use types like React.FormEvent.
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createSupabaseClient } from '@/lib/supabaseClient'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function MarketingPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [authLoading, setAuthLoading] = useState(true)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    const checkSession = async () => {
      try {
        const supabaseClient = createSupabaseClient();
        if (!supabaseClient) {
          setAuthLoading(false);
          return;
        }
        
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session) {
          router.push('/dashboard');
          return;
        }
      } catch (err) {
        console.error('Error checking session:', err);
      }
      setAuthLoading(false);
    };

    checkSession();
  }, [router]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const supabaseClient = createSupabaseClient();
      if (!supabaseClient) {
        throw new Error('Authentication service not available. Please check your connection and try again.');
      }
      
      console.log('Attempting to sign in with email:', email);
      
      const { error } = await supabaseClient.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      })
      
      if (error) {
        console.error('Supabase auth error:', error);
        throw error;
      }
      
      console.log('Email sent successfully');
      setSubmitted(true)
    } catch (err: any) {
      console.error('Sign in error:', err);
      setError(err.message || 'An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]">
        <div className="text-center mb-12">
            <h1 className="text-5xl font-bold tracking-tighter">Unsigned Connect Pro</h1>
            <p className="text-lg text-muted-foreground mt-2">All the tools you need to launch your music career.</p>
            <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-xs bg-purple-900/50 border border-purple-700 text-purple-300">
              🚀 Demo Mode - No real emails sent
            </div>
        </div>
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle>Get Started</CardTitle>
          <CardDescription>
            {submitted ? 'Check your email for the magic link!' : 'Sign in or create an account to continue.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="text-center p-4 bg-blue-900/50 border border-blue-700 rounded-md">
                <p className="mb-3">🎉 Welcome to the demo!</p>
                <p className="text-sm text-gray-300 mb-4">In a real app, you'd receive an email with a magic link.</p>
                <button 
                  onClick={() => {
                    localStorage.setItem('mock_session', JSON.stringify({ email }));
                    router.push('/dashboard');
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
                >
                  Continue to Dashboard →
                </button>
            </div>
          ) : (
            <form onSubmit={handleSignIn} className="space-y-4">
              <Input
                type="email"
                placeholder="you@artist.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="text-white bg-gray-800 border-gray-600 placeholder:text-gray-400"
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Sending...' : 'Sign In with Email'}
              </Button>
              {error && <p className="text-red-500 text-sm">{error}</p>}
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}