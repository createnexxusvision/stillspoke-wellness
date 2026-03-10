'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'

// Human silhouettes in nature activities — SVG illustrations representing Black practitioners
function YogaSilhouette() {
  return (
    <svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Ground / earth */}
      <ellipse cx="60" cy="145" rx="50" ry="8" fill="#2d3d2a" opacity="0.5"/>
      {/* Body — warrior II pose */}
      <ellipse cx="60" cy="38" rx="9" ry="9" fill="#1e3010" opacity="0.85"/>
      {/* Torso */}
      <path d="M60 47 L60 90" stroke="#1e3010" strokeWidth="10" strokeLinecap="round" opacity="0.85"/>
      {/* Arms extended — warrior II */}
      <path d="M24 68 L96 68" stroke="#1e3010" strokeWidth="7" strokeLinecap="round" opacity="0.85"/>
      {/* Front leg */}
      <path d="M60 90 L80 125 L82 145" stroke="#1e3010" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity="0.85"/>
      {/* Back leg */}
      <path d="M60 90 L38 125 L30 145" stroke="#1e3010" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity="0.85"/>
      {/* Ochre glow behind figure */}
      <ellipse cx="60" cy="80" rx="38" ry="55" fill="#c4902a" opacity="0.06"/>
    </svg>
  )
}

function CyclistSilhouette() {
  return (
    <svg viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Wheels */}
      <circle cx="42" cy="105" r="28" stroke="#1e3010" strokeWidth="5" opacity="0.8"/>
      <circle cx="118" cy="105" r="28" stroke="#1e3010" strokeWidth="5" opacity="0.8"/>
      <circle cx="42" cy="105" r="4" fill="#1e3010" opacity="0.8"/>
      <circle cx="118" cy="105" r="4" fill="#1e3010" opacity="0.8"/>
      {/* Spokes */}
      <line x1="42" y1="77" x2="42" y2="133" stroke="#1e3010" strokeWidth="1.5" opacity="0.5"/>
      <line x1="14" y1="105" x2="70" y2="105" stroke="#1e3010" strokeWidth="1.5" opacity="0.5"/>
      <line x1="90" y1="105" x2="146" y2="105" stroke="#1e3010" strokeWidth="1.5" opacity="0.5"/>
      <line x1="90" y1="77" x2="90" y2="133" stroke="#1e3010" strokeWidth="1.5" opacity="0.5"/>
      {/* Frame */}
      <path d="M42 105 L80 60 L118 105" stroke="#1e3010" strokeWidth="5" fill="none" strokeLinejoin="round" opacity="0.8"/>
      <path d="M80 60 L100 75 L118 105" stroke="#1e3010" strokeWidth="4" fill="none" opacity="0.8"/>
      {/* Handlebar */}
      <path d="M100 60 L112 50 M112 50 L120 54 M112 50 L120 46" stroke="#1e3010" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
      {/* Seat */}
      <path d="M74 55 L88 55" stroke="#1e3010" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
      {/* Rider head */}
      <circle cx="118" cy="44" r="10" fill="#1e3010" opacity="0.85"/>
      {/* Rider body — crouched over bars */}
      <path d="M118 54 Q110 65 100 68 Q95 68 90 65" stroke="#1e3010" strokeWidth="9" strokeLinecap="round" fill="none" opacity="0.85"/>
      {/* Rider legs */}
      <path d="M90 65 Q85 80 80 90" stroke="#1e3010" strokeWidth="7" strokeLinecap="round" opacity="0.8"/>
      <path d="M80 90 Q70 95 65 100" stroke="#1e3010" strokeWidth="7" strokeLinecap="round" opacity="0.8"/>
      {/* Ochre glow */}
      <ellipse cx="100" cy="80" rx="45" ry="35" fill="#c4902a" opacity="0.05"/>
    </svg>
  )
}

function MeditationSilhouette() {
  return (
    <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Cosmic ring behind figure — afrofuturist halo */}
      <circle cx="60" cy="65" r="48" stroke="#c4902a" strokeWidth="0.75" opacity="0.2"/>
      <circle cx="60" cy="65" r="40" stroke="#c4902a" strokeWidth="0.5" opacity="0.15"/>
      <circle cx="60" cy="65" r="32" stroke="#8fab7e" strokeWidth="0.5" opacity="0.12"/>
      {/* Ground */}
      <ellipse cx="60" cy="128" rx="40" ry="6" fill="#2d3d2a" opacity="0.4"/>
      {/* Head */}
      <circle cx="60" cy="35" r="11" fill="#1e3010" opacity="0.85"/>
      {/* Torso — seated */}
      <path d="M60 46 L60 90" stroke="#1e3010" strokeWidth="12" strokeLinecap="round" opacity="0.85"/>
      {/* Crossed legs */}
      <path d="M60 90 Q45 100 28 100 Q32 118 50 120" stroke="#1e3010" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.85"/>
      <path d="M60 90 Q75 100 92 100 Q88 118 70 120" stroke="#1e3010" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.85"/>
      {/* Arms — hands resting on knees */}
      <path d="M54 65 Q40 80 30 100" stroke="#1e3010" strokeWidth="6" strokeLinecap="round" opacity="0.8"/>
      <path d="M66 65 Q80 80 90 100" stroke="#1e3010" strokeWidth="6" strokeLinecap="round" opacity="0.8"/>
      {/* Stars / cosmic particles near head */}
      <circle cx="42" cy="22" r="1.5" fill="#c4902a" opacity="0.7"/>
      <circle cx="78" cy="18" r="1" fill="#c4902a" opacity="0.5"/>
      <circle cx="88" cy="28" r="1.5" fill="#c4902a" opacity="0.6"/>
      <circle cx="34" cy="30" r="1" fill="#8fab7e" opacity="0.5"/>
    </svg>
  )
}

const pillars = [
  {
    title: 'Representation',
    body: 'When you see yourself in a wellness space — as the teacher, the student, the one at rest — it changes what you believe is possible for your body.',
  },
  {
    title: 'Belonging',
    body: 'The outdoors. The studio. The virtual sanctuary. These have always been yours. StillSpoke is built to affirm that — loudly, quietly, always.',
  },
  {
    title: 'Reclamation',
    body: 'Rest is resistance. Nature is ancestry. Breath is birthright. We are not here to perform wellness. We are here to return to ourselves.',
  },
]

export function CommunitySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="representation" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Deep atmospheric background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-soil via-canopy/15 to-soil" />
        {/* Cosmic amber radial */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 50% 50%, rgba(196,144,42,0.08) 0%, transparent 70%)`,
          }}
        />
        {/* Afrofuturist grid lines — very subtle */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c4902a" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="section-container relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="font-body text-xs text-ochre tracking-[0.35em] uppercase mb-6">
            For the Culture. For the Body. For the Wild.
          </p>
          <h2 className="font-display text-cream mb-6 leading-[1.05]">
            The wild was
            <br />
            <em className="text-gradient-earth italic">always yours.</em>
          </h2>
          <p className="font-body text-stone text-lg max-w-xl mx-auto leading-relaxed">
            Wellness was not created without us. The land was never foreign to us.
            StillSpoke exists to make that truth visible — in every session,
            every sanctuary, every breath.
          </p>
        </motion.div>

        {/* Human silhouettes — practitioners in nature */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mb-20">
          {[
            { component: <YogaSilhouette />, label: 'Restorative Yoga', h: 'h-48' },
            { component: <CyclistSilhouette />, label: 'Trail Cycling', h: 'h-36 self-end' },
            { component: <MeditationSilhouette />, label: 'Sound Meditation', h: 'h-48' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 * i, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={`flex flex-col items-center gap-3 ${item.h}`}
            >
              <div className="flex-1 w-full flex items-end justify-center">
                {item.component}
              </div>
              <span className="font-body text-xs text-stone/60 tracking-[0.15em] uppercase">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* The three pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="luxury-card p-8"
            >
              <div className="w-8 h-px bg-ochre/50 mb-6" />
              <h3 className="font-display text-2xl text-cream mb-4 font-normal">
                {pillar.title}
              </h3>
              <p className="font-body text-sm text-stone leading-relaxed">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Pull quote + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-center"
        >
          <blockquote className="font-display text-3xl md:text-4xl text-cream italic font-light leading-relaxed max-w-2xl mx-auto mb-8">
            &ldquo;Rest is not a reward.
            <br />
            It is a right.&rdquo;
          </blockquote>
          <div className="divider-sacred" />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link href="#services" className="btn-primary px-10 py-4">
              Find Your Practice
            </Link>
            <Link href="#world" className="btn-ghost px-10 py-4">
              Enter the Sanctuary
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
