'use client'
// Fix: Import React to use types like React.FormEvent.
import React, { useState } from 'react'
import { createSupabaseClient } from '@/lib/supabaseClient'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function MarketingPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const supabase = createSupabaseClient()

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      })
      if (error) throw error
      setSubmitted(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]">
        <div className="text-center mb-12">
            <h1 className="text-5xl font-bold tracking-tighter">Unsigned Connect Pro</h1>
            <p className="text-lg text-muted-foreground mt-2">All the tools you need to launch your music career.</p>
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
            <div className="text-center p-4 bg-green-900/50 border border-green-700 rounded-md">
                <p>Email sent!</p>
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