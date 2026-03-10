'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Our Story', href: '#about' },
  { label: 'Enter the World', href: '#world' },
  { label: 'Sessions', href: '#services' },
  { label: 'Events', href: '#events' },
  { label: 'Community', href: '#community' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed top-0 left-0 right-0 z-50"
      role="banner"
    >
      {/* Nav container */}
      <div
        className={`mx-4 mt-4 rounded-2xl transition-all duration-700 ${
          scrolled
            ? 'bg-soil/90 backdrop-blur-xl border border-moss/40 shadow-2xl'
            : 'bg-transparent border border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="StillSpoke Wellness — Home"
          >
            {/* StillSpoke Logo Mark */}
            <div className="relative w-10 h-10 shrink-0">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                {/* Forest green circle background */}
                <circle cx="50" cy="50" r="49" fill="#1b3d26"/>
                {/* Central S-wave — the defining mark */}
                <path d="M50 10 C64 10 72 20 72 32 C72 50 28 50 28 68 C28 80 36 90 50 90"
                  stroke="#c4902a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                {/* Upper hemisphere concentric arcs */}
                <path d="M36 10 C50 6 70 14 74 32 C76 42 68 48 58 50"
                  stroke="#c4902a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85"/>
                <path d="M22 14 C40 4 76 10 82 34 C85 48 76 54 64 54"
                  stroke="#c4902a" strokeWidth="1.75" fill="none" strokeLinecap="round" opacity="0.65"/>
                <path d="M10 20 C30 4 82 8 90 36 C94 52 84 60 70 58"
                  stroke="#c4902a" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.4"/>
                {/* Lower hemisphere concentric arcs (mirrored) */}
                <path d="M64 90 C50 94 30 86 26 68 C24 58 32 52 42 50"
                  stroke="#c4902a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85"/>
                <path d="M78 86 C60 96 24 90 18 66 C15 52 24 46 36 46"
                  stroke="#c4902a" strokeWidth="1.75" fill="none" strokeLinecap="round" opacity="0.65"/>
                <path d="M90 80 C70 96 18 92 10 64 C6 48 16 40 30 42"
                  stroke="#c4902a" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.4"/>
              </svg>
            </div>
            <div>
              <span className="font-display text-xl font-light text-cream tracking-widest block leading-none uppercase" style={{ letterSpacing: '0.12em' }}>
                StillSpoke
              </span>
              <span className="font-body text-xs text-stone/70 tracking-[0.25em] uppercase">
                Wellness
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-sm text-stone hover:text-cream transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/login"
              className="font-body text-sm text-stone hover:text-cream transition-colors duration-300"
            >
              Sign In
            </Link>
            <Link
              href="#services"
              className="btn-primary text-sm px-6 py-2.5"
            >
              Book a Session
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-stone hover:text-cream transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mx-4 mt-2 rounded-2xl bg-soil/95 backdrop-blur-xl border border-moss/40 shadow-2xl overflow-hidden"
          >
            <nav className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-body text-lg text-stone hover:text-cream transition-colors py-1 border-b border-moss/20 last:border-0"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#services"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-4 justify-center"
              >
                Book a Session
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
