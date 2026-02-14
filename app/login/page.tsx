'use client'

import { createClient } from '../../lib/supabase/client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [loading, setLoading] = useState(false)
  const [signupSuccess, setSignupSuccess] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    if (!signupSuccess) return
    const timer = setTimeout(() => {
      setIsSignUp(false)
      setSignupSuccess(false)
      setMessage(null)
    }, 2000)
    return () => clearTimeout(timer)
  }, [signupSuccess])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setMessage(null)
    setLoading(true)

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        setMessage({ type: 'success', text: 'Account created successfully! Redirecting to sign in...' })
        setSignupSuccess(true)
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        router.push('/dashboard')
        router.refresh()
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'An error occurred',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-pes-gray-light/30 px-4 pt-8">
      {message?.type === 'success' && (
        <div
          role="alert"
          className="mb-6 w-full max-w-md rounded-lg border-2 border-pes-lime bg-pes-lime/25 px-4 py-3 text-base font-medium text-pes-dark shadow-md"
        >
          {message.text}
        </div>
      )}
      <div className="flex flex-1 items-center">
        <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg border border-pes-gray-light">
        <h1 className="text-2xl font-bold text-center mb-6 text-pes-dark">
          {isSignUp ? 'Create account' : 'Sign in'}
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-pes-dark mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full px-3 py-2 border border-pes-gray-light rounded-md focus:outline-none focus:ring-2 focus:ring-pes-dark focus:border-transparent"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-pes-dark mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              className="w-full px-3 py-2 border border-pes-gray-light rounded-md focus:outline-none focus:ring-2 focus:ring-pes-dark focus:border-transparent"
              placeholder="••••••••"
            />
          </div>
          {message?.type === 'error' && (
            <p role="alert" className="text-sm text-red-600">
              {message.text}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-pes-dark text-white font-medium rounded-md hover:bg-pes-dark-hover focus:outline-none focus:ring-2 focus:ring-pes-lime focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Loading...' : isSignUp ? 'Sign up' : 'Sign in'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-pes-gray">
          {isSignUp ? (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className="text-pes-dark hover:underline font-medium focus:outline-none focus:ring-2 focus:ring-pes-lime focus:ring-offset-2 rounded"
              >
                Sign in
              </button>
            </>
          ) : (
            <>
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className="text-pes-dark hover:underline font-medium focus:outline-none focus:ring-2 focus:ring-pes-lime focus:ring-offset-2 rounded"
              >
                Sign up
              </button>
            </>
          )}
        </p>
        </div>
      </div>
    </div>
  )
}
