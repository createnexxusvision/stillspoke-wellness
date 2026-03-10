'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, CheckCircle } from 'lucide-react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function EmailSignup() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) return

    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/email/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Something went wrong')
      }

      setStatus('success')
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Please try again.')
    }
  }

  return (
    <section id="newsletter" className="relative py-32">
      {/* Deep earth gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-soil via-moss/20 to-soil" />

      {/* Atmospheric glow */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(196,144,42,0.15) 0%, transparent 70%)',
        }}
      />

      <div className="section-container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            {/* Breath circle animation */}
            <div className="flex justify-center mb-10">
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 rounded-full border border-ochre/20 animate-[breath_4s_ease-in-out_infinite]" />
                <div className="absolute inset-3 rounded-full border border-ochre/30 animate-[breath_4s_ease-in-out_infinite_0.5s]" />
                <div className="absolute inset-6 rounded-full bg-ochre/10 animate-[breath_4s_ease-in-out_infinite_1s]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl" aria-hidden="true">🌱</span>
                </div>
              </div>
            </div>

            <p className="font-body text-xs text-ochre tracking-[0.3em] uppercase mb-6">
              Join the Community
            </p>

            <h2 className="font-display text-cream mb-6">
              The Still
              <em className="text-sage italic"> — </em>
              our newsletter.
            </h2>

            <p className="font-body text-stone text-lg mb-4 leading-relaxed">
              Seasonal reflections, upcoming events, new world environments,
              and quiet wisdom — delivered when the time is right, not on a
              relentless schedule.
            </p>

            <p className="font-body text-sm text-stone/60 mb-10">
              We respect your inbox as much as your nervous system.
              Unsubscribe any time.
            </p>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4"
              >
                <CheckCircle size={48} className="text-meadow" />
                <p className="font-display text-2xl text-cream">
                  Welcome to the practice.
                </p>
                <p className="font-body text-stone">
                  Check your inbox — a welcome from Danny is on its way.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name (optional)"
                    className="flex-1 bg-moss/20 border border-sage/20 rounded-2xl px-5 py-3.5 font-body text-cream placeholder:text-stone/50 focus:outline-none focus:border-ochre/50 transition-colors"
                    disabled={status === 'loading'}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 bg-moss/20 border border-sage/20 rounded-2xl px-5 py-3.5 font-body text-cream placeholder:text-stone/50 focus:outline-none focus:border-ochre/50 transition-colors"
                    disabled={status === 'loading'}
                  />
                </div>

                {errorMsg && (
                  <p className="font-body text-sm text-amber" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading' || !email}
                  className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Joining...
                    </>
                  ) : (
                    'Join the Still'
                  )}
                </button>

                <p className="font-body text-xs text-stone/50">
                  By subscribing, you agree to our{' '}
                  <a href="/privacy" className="underline hover:text-stone transition-colors">
                    Privacy Policy
                  </a>
                  . We never sell your information.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
