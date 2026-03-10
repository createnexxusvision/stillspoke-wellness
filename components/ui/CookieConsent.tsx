'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('stillspoke-cookie-consent')
    if (!consent) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem('stillspoke-cookie-consent', 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('stillspoke-cookie-consent', 'declined')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed bottom-24 left-4 right-4 z-50 md:left-auto md:right-6 md:max-w-sm"
          role="dialog"
          aria-label="Cookie consent"
          aria-modal="true"
        >
          <div className="glass-card p-5 shadow-2xl">
            <p className="font-body text-sm text-stone leading-relaxed mb-4">
              We use essential cookies only. No ad tracking, no data selling.
              <Link href="/privacy" className="text-ochre hover:text-amber ml-1 transition-colors">
                Privacy Policy
              </Link>
            </p>
            <div className="flex gap-3">
              <button
                onClick={accept}
                className="flex-1 btn-primary text-sm py-2.5 justify-center"
              >
                Accept
              </button>
              <button
                onClick={decline}
                className="flex-1 btn-ghost text-sm py-2.5 justify-center"
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
