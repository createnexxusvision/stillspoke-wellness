'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Calendar, MapPin, Users } from 'lucide-react'

// In production, fetch from Supabase events table
const events = [
  {
    id: '1',
    title: 'Full Moon Sound Bath',
    date: 'March 14, 2026',
    time: '7:00 — 9:00 PM',
    location: 'Outdoor — Riverside Park',
    type: 'Sound Healing',
    capacity: 30,
    spotsLeft: 12,
    price: 25,
    description:
      'Luna is full. Let the crystal bowls carry you through intention, release, and renewal.',
  },
  {
    id: '2',
    title: 'Spring Equinox Ceremony',
    date: 'March 20, 2026',
    time: '6:00 — 8:30 PM',
    location: 'StillSpoke Studio',
    type: 'Community Circle',
    capacity: 20,
    spotsLeft: 5,
    price: 35,
    description:
      'Mark the turning of the seasons. Yoga, breathwork, and shared reflection at the threshold of spring.',
  },
  {
    id: '3',
    title: 'Grounded World Launch Party',
    date: 'April 5, 2026',
    time: '3:00 — 6:00 PM',
    location: 'Virtual + In-Person',
    type: 'Community Event',
    capacity: 100,
    spotsLeft: 67,
    price: 0,
    description:
      'The Grounded World opens. Join us live as we enter the digital nature sanctuary together for the first time.',
  },
]

export function EventsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="events" className="relative py-32" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-soil via-canopy/10 to-soil" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6"
        >
          <div>
            <p className="font-body text-xs text-ochre tracking-[0.3em] uppercase mb-4">
              Upcoming Events
            </p>
            <h2 className="font-display text-cream">
              Gather with us.
            </h2>
          </div>
          <Link
            href="/events"
            className="btn-ghost text-sm self-start lg:self-auto"
          >
            All Events →
          </Link>
        </motion.div>

        {/* Event cards */}
        <div className="space-y-5">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 * i }}
              className="glass-card p-6 lg:p-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                {/* Date badge */}
                <div className="lg:w-28 shrink-0 text-center">
                  <div className="w-20 h-20 mx-auto lg:mx-0 rounded-2xl bg-moss/40 border border-sage/20 flex flex-col items-center justify-center">
                    <span className="font-body text-xs text-ochre tracking-widest uppercase">
                      {event.date.split(' ')[0]}
                    </span>
                    <span className="font-display text-3xl text-cream leading-none">
                      {event.date.split(' ')[1].replace(',', '')}
                    </span>
                  </div>
                </div>

                {/* Event info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-body text-xs text-ochre bg-ochre/10 px-3 py-1 rounded-full border border-ochre/20">
                      {event.type}
                    </span>
                    {event.spotsLeft <= 10 && (
                      <span className="font-body text-xs text-amber bg-amber/10 px-3 py-1 rounded-full border border-amber/20">
                        {event.spotsLeft} spots left
                      </span>
                    )}
                    {event.price === 0 && (
                      <span className="font-body text-xs text-meadow bg-meadow/10 px-3 py-1 rounded-full border border-meadow/20">
                        Free
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl text-cream mb-2">
                    {event.title}
                  </h3>
                  <p className="font-body text-stone text-sm mb-4 max-w-xl leading-relaxed">
                    {event.description}
                  </p>

                  <div className="flex flex-wrap gap-5 text-xs text-stone/70 font-body">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} />
                      {event.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} />
                      {event.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users size={13} />
                      {event.spotsLeft} of {event.capacity} spots open
                    </span>
                  </div>
                </div>

                {/* Price + CTA */}
                <div className="lg:text-right shrink-0">
                  <div className="font-display text-3xl text-cream mb-3">
                    {event.price === 0 ? 'Free' : `$${event.price}`}
                  </div>
                  <Link
                    href={`#book-${event.id}`}
                    className="btn-primary text-sm px-6 py-2.5"
                  >
                    Reserve Spot
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
