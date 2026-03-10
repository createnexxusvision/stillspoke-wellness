'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirect') ?? '/dashboard'

  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError('Invalid email or password. Please try again.')
      setLoading(false)
      return
    }

    router.push(redirectTo)
  }

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/api/auth/callback?next=${redirectTo}` },
    })
  }

  return (
    <div className="min-h-screen bg-soil flex items-center justify-center px-4">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial from-moss/10 via-transparent to-soil pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-block">
            <span className="font-display text-3xl text-cream font-light">StillSpoke</span>
          </Link>
          <p className="font-body text-sm text-stone mt-1">Return to the practice.</p>
        </div>

        <div className="glass-card p-8">
          <h1 className="font-display text-2xl text-cream mb-6 text-center">Sign In</h1>

          <form onSubmit={handleLogin} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="font-body text-xs text-stone uppercase tracking-wide block mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full bg-moss/20 border border-sage/20 rounded-xl px-4 py-3 font-body text-cream placeholder:text-stone/50 focus:outline-none focus:border-ochre/50 transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="font-body text-xs text-stone uppercase tracking-wide block mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full bg-moss/20 border border-sage/20 rounded-xl px-4 py-3 font-body text-cream placeholder:text-stone/50 focus:outline-none focus:border-ochre/50 transition-colors"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="font-body text-sm text-amber" role="alert">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center mt-2"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : 'Enter'}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-moss/30" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-transparent px-3 font-body text-xs text-stone">or</span>
            </div>
          </div>

          <button
            onClick={handleGoogleLogin}
            className="btn-ghost w-full justify-center text-sm"
          >
            Continue with Google
          </button>

          <p className="text-center font-body text-sm text-stone mt-6">
            New here?{' '}
            <Link href="/signup" className="text-ochre hover:text-amber transition-colors">
              Create account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
