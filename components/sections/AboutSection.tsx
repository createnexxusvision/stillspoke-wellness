'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const values = [
  {
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8"><path d="M16 4C16 4 6 10 6 18C6 24 10 28 16 28C22 28 26 24 26 18C26 10 16 4 16 4Z" fill="#5c7a51" opacity="0.7"/><path d="M16 4C16 4 12 12 12 18C12 24 14 28 16 28C18 28 20 24 20 18C20 12 16 4 16 4Z" fill="#8fab7e" opacity="0.6"/></svg>
    ),
    title: 'Trauma-Informed',
    body: 'Every session, every space — designed with your nervous system\'s safety first.',
  },
  {
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8"><path d="M4 16 Q10 8 16 16 Q22 24 28 16" stroke="#c4902a" strokeWidth="2" fill="none" strokeLinecap="round"/><path d="M4 20 Q10 12 16 20 Q22 28 28 20" stroke="#c4902a" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6"/><path d="M4 12 Q10 4 16 12 Q22 20 28 12" stroke="#c4902a" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.35"/></svg>
    ),
    title: 'Nature-Rooted',
    body: 'We bring the regulation that rivers, forests, and open sky have always offered.',
  },
  {
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8"><circle cx="16" cy="16" r="10" stroke="#c4902a" strokeWidth="1.5"/><circle cx="16" cy="16" r="6" stroke="#c4902a" strokeWidth="1" opacity="0.7"/><circle cx="16" cy="16" r="2.5" fill="#c4902a" opacity="0.9"/></svg>
    ),
    title: 'Non-Performative',
    body: 'No hustle. No "level up." Grounding is not a fix — it\'s a return.',
  },
  {
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8"><circle cx="10" cy="12" r="4" fill="#5c7a51" opacity="0.7"/><circle cx="22" cy="12" r="4" fill="#5c7a51" opacity="0.7"/><circle cx="16" cy="22" r="4" fill="#8fab7e" opacity="0.7"/><path d="M10 12 L22 12 M16 12 L16 22" stroke="#c4902a" strokeWidth="1" opacity="0.5"/></svg>
    ),
    title: 'Communal',
    body: 'Healing is witnessed. You are not alone in this practice.',
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-soil via-moss/10 to-soil pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left — Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Eyebrow */}
            <p className="font-body text-xs text-ochre tracking-[0.3em] uppercase mb-6">
              Our Story
            </p>

            <h2 className="font-display text-cream mb-8">
              Still. Grounded.
              <br />
              <em className="text-sage italic">Sacred.</em>
            </h2>

            <div className="space-y-5">
              <p className="font-body text-stone leading-relaxed">
                StillSpoke was born from a simple truth: the most profound healing
                Danny ever found came from nature. From the silence of Joshua Tree at
                3am. From the way a mossy rainforest path slows your breath without asking.
              </p>
              <p className="font-body text-stone leading-relaxed">
                As a Black restorative yoga teacher, cyclist, and sound healer, Danny
                built StillSpoke because too many wellness spaces were not built for us.
                Not for our history. Not for our nervous systems. Not for our joy in the wild.
              </p>
              <p className="font-body text-stone leading-relaxed">
                This is a homecoming. Every body belongs here.
                Every breath counts. You are already whole.
              </p>
            </div>

            {/* Quote */}
            <div className="mt-10 pl-6 border-l-2 border-ochre/40">
              <blockquote className="font-display text-2xl text-cream italic font-light leading-relaxed">
                "Grounding is not a fix.
                <br />
                It&apos;s a return."
              </blockquote>
              <cite className="font-body text-sm text-stone mt-3 block not-italic">
                — Danny, Founder, StillSpoke Wellness
              </cite>
            </div>
          </motion.div>

          {/* Right — Values grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: 0.3 + i * 0.12,
                }}
                className="glass-card p-6"
              >
                <div className="mb-4" aria-hidden="true">
                  {val.mark}
                </div>
                <h3 className="font-display text-xl text-cream mb-2 font-normal">
                  {val.title}
                </h3>
                <p className="font-body text-sm text-stone leading-relaxed">
                  {val.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
