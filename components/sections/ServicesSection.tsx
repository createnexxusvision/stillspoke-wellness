'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Check } from 'lucide-react'

const tiers = [
  {
    id: 'rooted',
    name: 'Rooted',
    price: 15,
    period: '/month',
    description: 'Step onto the path.',
    features: [
      'Community circle access',
      'Weekly newsletter (The Still)',
      'Event early-bird pricing',
      'Monthly group breathwork call',
      'Resource library',
    ],
    cta: 'Start Rooted',
    href: '/signup?plan=rooted',
    featured: false,
  },
  {
    id: 'grounded',
    name: 'Grounded',
    price: 35,
    period: '/month',
    description: 'Go deeper.',
    features: [
      'Everything in Rooted',
      'Full Grounded World access (all environments)',
      'Seasonal live online ceremonies',
      'Member-only sound healing recordings',
      'Priority booking',
      'Upload your own field recordings',
    ],
    cta: 'Get Grounded',
    href: '/signup?plan=grounded',
    featured: true,
  },
  {
    id: 'sacred',
    name: 'Sacred',
    price: 75,
    period: '/month',
    description: 'Full immersion.',
    features: [
      'Everything in Grounded',
      '1 private session per month (60 min)',
      'Custom breathwork protocol',
      'Direct messaging with Danny',
      'Sacred inner circle (small group)',
      'Annual retreat discounts',
    ],
    cta: 'Enter Sacred',
    href: '/signup?plan=sacred',
    featured: false,
  },
]

const sessions = [
  {
    name: 'Drop-In Session',
    price: 20,
    description: 'Single class. Any day, any style.',
    href: '#book',
  },
  {
    name: 'Private 1:1 (60 min)',
    price: 85,
    description: 'Restorative yoga or sound healing. Tailored entirely to you.',
    href: '#book',
  },
  {
    name: '4-Week Series',
    price: 68,
    description: 'Save $12. Deep dive into one practice area.',
    href: '#book',
  },
  {
    name: 'Corporate Wellness',
    price: null,
    description: 'Group sessions for teams. Custom packages.',
    href: '#book',
  },
]

export function ServicesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="relative py-32" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-soil via-moss/5 to-soil" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="font-body text-xs text-ochre tracking-[0.3em] uppercase mb-6">
            Sessions & Memberships
          </p>
          <h2 className="font-display text-cream mb-6">
            Find your place
            <br />
            in the practice.
          </h2>
          <p className="font-body text-stone text-lg">
            Every body. Every schedule. Every budget.
            No judgment in how you arrive.
          </p>
        </motion.div>

        {/* Membership tiers */}
        <div className="grid lg:grid-cols-3 gap-6 mb-20">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 * i }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                tier.featured
                  ? 'bg-gradient-to-b from-moss/60 to-canopy/40 border-2 border-ochre/50 shadow-2xl shadow-ochre/10'
                  : 'glass-card'
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="font-body text-xs text-soil bg-ochre px-4 py-1.5 rounded-full font-medium tracking-wide">
                    Most Chosen
                  </span>
                </div>
              )}

              <div className="mb-8">
                <p className="font-body text-xs text-ochre tracking-[0.2em] uppercase mb-2">
                  {tier.name}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-5xl text-cream font-light">
                    ${tier.price}
                  </span>
                  <span className="font-body text-stone text-sm">{tier.period}</span>
                </div>
                <p className="font-body text-stone text-sm mt-2">{tier.description}</p>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={15} className="text-meadow mt-0.5 shrink-0" />
                    <span className="font-body text-sm text-stone">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={tier.href}
                className={tier.featured ? 'btn-primary justify-center' : 'btn-ghost justify-center'}
              >
                {tier.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider-sacred" />

        {/* Single sessions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="font-display text-3xl text-cream text-center mb-12">
            Drop-in & Private Sessions
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sessions.map((session, i) => (
              <motion.div
                key={session.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.5 + i * 0.1 }}
                className="glass-card p-6 flex flex-col"
              >
                <h4 className="font-display text-xl text-cream mb-2">
                  {session.name}
                </h4>
                <p className="font-body text-sm text-stone mb-4 flex-1">
                  {session.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl text-ochre">
                    {session.price ? `$${session.price}` : 'Custom'}
                  </span>
                  <Link
                    href={session.href}
                    className="font-body text-sm text-ochre hover:text-amber transition-colors"
                  >
                    Book →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Crypto payment note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-center font-body text-xs text-stone/60 mt-10"
        >
          We accept credit/debit cards, Apple Pay, Google Pay, ETH, and USDC.
        </motion.p>
      </div>
    </section>
  )
}
