'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const testimonials = [
  {
    quote: "I arrived skeptical. I left in tears — the good kind. Danny held space like no teacher I've ever had. StillSpoke feels like finding home in your own body.",
    name: 'Maya K.',
    role: 'Regular practitioner, 8 months',
    environment: 'Restorative Yoga',
  },
  {
    quote: "The sound bath was unlike anything. I've been dealing with chronic stress for years. Ninety minutes in that circle and something shifted. I keep coming back.",
    name: 'James T.',
    role: 'Drop-in → Sacred member',
    environment: 'Sound Healing',
  },
  {
    quote: "What I love about StillSpoke is what it ISN'T. No performance. No pushing. No 'level up' language. Just breath. Just ground. Just us.",
    name: 'Sofia R.',
    role: 'Community member',
    environment: 'Grounded World',
  },
  {
    quote: "I entered the rainforest environment at 2am during a panic attack. Forty minutes of listening to that creek. I could breathe again. I can't explain it — I just know it works.",
    name: 'Alex M.',
    role: 'Grounded member',
    environment: 'Rainforest World',
  },
]

export function TestimonialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="community" className="relative py-32" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-soil via-moss/8 to-soil" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="font-body text-xs text-ochre tracking-[0.3em] uppercase mb-6">
            Community
          </p>
          <h2 className="font-display text-cream mb-4">
            Witnessed & whole.
          </h2>
          <p className="font-body text-stone">
            Healing is a collective practice. Here is what the community says.
          </p>
        </motion.div>

        {/* Testimonials — asymmetric masonry-like layout */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 * i }}
              className={`glass-card p-8 ${i === 1 ? 'md:mt-10' : ''} ${i === 3 ? 'md:-mt-6' : ''}`}
            >
              {/* Quote mark */}
              <div className="font-display text-6xl text-ochre/30 leading-none mb-4 select-none">
                &ldquo;
              </div>
              <blockquote className="font-body text-cream leading-relaxed mb-6">
                {t.quote}
              </blockquote>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-body text-sm text-cream font-medium">{t.name}</p>
                  <p className="font-body text-xs text-stone">{t.role}</p>
                </div>
                <span className="font-body text-xs text-ochre bg-ochre/10 px-3 py-1 rounded-full border border-ochre/20">
                  {t.environment}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: '200+', label: 'Active community members' },
            { value: '98%', label: 'Would return again' },
            { value: '8.9/10', label: 'Average NPS score' },
            { value: '3 cities', label: 'Live offerings' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl text-cream mb-2">{stat.value}</div>
              <div className="font-body text-xs text-stone tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex items-center justify-center gap-8 mt-16"
        >
          <p className="font-body text-sm text-stone">Follow the practice:</p>
          {[
            { platform: 'Instagram', handle: '@stillspokewellness', href: 'https://instagram.com/stillspokewellness' },
            { platform: 'TikTok', handle: '@stillspoke', href: 'https://tiktok.com/@stillspoke' },
            { platform: 'Facebook', handle: 'StillSpoke Wellness', href: 'https://facebook.com/stillspokewellness' },
          ].map((social) => (
            <a
              key={social.platform}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs text-stone hover:text-ochre transition-colors"
              aria-label={`Follow us on ${social.platform}`}
            >
              {social.handle}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
