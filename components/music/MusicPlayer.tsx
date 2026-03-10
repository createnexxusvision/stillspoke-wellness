'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, SkipForward, Volume2, VolumeX, Music2, ChevronUp, ChevronDown } from 'lucide-react'

interface Track {
  id: string
  title: string
  artist: string
  url?: string // Optional — use Supabase Storage URL
  duration?: string
  mood: string
}

// Curated playlist — Danny to add actual audio files to Supabase Storage
const playlist: Track[] = [
  {
    id: '1',
    title: 'A Love Supreme (Edit)',
    artist: 'Alice Coltrane',
    mood: 'deep',
    duration: '6:12',
  },
  {
    id: '2',
    title: 'Something About April II',
    artist: 'Michael Wollny Trio',
    mood: 'gentle',
    duration: '5:44',
  },
  {
    id: '3',
    title: 'New Blue Sun (Excerpt)',
    artist: 'André 3000',
    mood: 'ethereal',
    duration: '8:30',
  },
  {
    id: '4',
    title: 'Always Connected',
    artist: 'Surya Botofasina',
    mood: 'grounded',
    duration: '7:18',
  },
  {
    id: '5',
    title: 'As Long As There Is Need',
    artist: 'Carlos Niño & Friends',
    mood: 'floating',
    duration: '9:05',
  },
]

export function MusicPlayer() {
  const [expanded, setExpanded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [volume, setVolume] = useState(0.5)
  const audioRef = useRef<HTMLAudioElement>(null)

  const current = playlist[currentIndex]

  // Auto-start ambient audio when component mounts (with user interaction gate)
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (audioRef.current && !playing) {
        // Don't auto-play — wait for user intent
      }
      document.removeEventListener('click', handleFirstInteraction)
    }
    document.addEventListener('click', handleFirstInteraction)
    return () => document.removeEventListener('click', handleFirstInteraction)
  }, [playing])

  const togglePlay = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {
        // Autoplay blocked — user must interact
      })
    }
    setPlaying(!playing)
  }

  const skipNext = () => {
    setCurrentIndex((i) => (i + 1) % playlist.length)
    setPlaying(true)
  }

  const toggleMute = () => {
    setMuted(!muted)
    if (audioRef.current) {
      audioRef.current.muted = !muted
    }
  }

  return (
    <>
      {/* Hidden audio element */}
      {current.url && (
        <audio
          ref={audioRef}
          src={current.url}
          loop={false}
          onEnded={skipNext}
          preload="none"
        />
      )}

      {/* Music player bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 no-print"
        style={{ width: 'min(420px, calc(100vw - 32px))' }}
      >
        <div className="glass-card px-5 py-3">
          {/* Expanded playlist */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mb-3 border-b border-moss/30 pb-3"
              >
                <p className="font-body text-xs text-ochre tracking-widest uppercase mb-3">
                  The Still — Ambient Playlist
                </p>
                <ul className="space-y-1.5">
                  {playlist.map((track, i) => (
                    <li key={track.id}>
                      <button
                        onClick={() => {
                          setCurrentIndex(i)
                          setPlaying(true)
                        }}
                        className={`w-full text-left flex items-center justify-between px-2 py-1.5 rounded-lg transition-colors ${
                          i === currentIndex
                            ? 'bg-ochre/10 text-ochre'
                            : 'text-stone hover:text-cream hover:bg-moss/20'
                        }`}
                      >
                        <span className="font-body text-sm">
                          {track.title}
                          <span className="text-xs ml-2 opacity-70">— {track.artist}</span>
                        </span>
                        {track.duration && (
                          <span className="font-mono text-xs opacity-60 ml-2">{track.duration}</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="font-body text-xs text-stone/50 mt-3">
                  Upload your recordings via Settings → Personal Sounds
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main controls row */}
          <div className="flex items-center gap-4">
            {/* Now playing info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Music2 size={13} className="text-ochre shrink-0" />
                <div className="overflow-hidden">
                  <p className="font-body text-xs text-cream truncate">{current.title}</p>
                  <p className="font-body text-xs text-stone/70 truncate">{current.artist}</p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="text-cream hover:text-ochre transition-colors"
                aria-label={playing ? 'Pause' : 'Play'}
              >
                {playing ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <button
                onClick={skipNext}
                className="text-stone hover:text-cream transition-colors"
                aria-label="Next track"
              >
                <SkipForward size={15} />
              </button>
              <button
                onClick={toggleMute}
                className="text-stone hover:text-cream transition-colors"
                aria-label={muted ? 'Unmute' : 'Mute'}
              >
                {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>
            </div>

            {/* Expand toggle */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-stone hover:text-cream transition-colors"
              aria-label={expanded ? 'Collapse playlist' : 'View playlist'}
            >
              {expanded ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
            </button>
          </div>

          {/* Playing indicator */}
          {playing && (
            <div className="flex items-center gap-0.5 mt-2 justify-center">
              {[0.3, 0.6, 1, 0.7, 0.4].map((h, i) => (
                <div
                  key={i}
                  className="w-0.5 rounded-full bg-ochre"
                  style={{
                    height: `${8 * h}px`,
                    animation: `breath ${0.8 + i * 0.2}s ease-in-out infinite`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </>
  )
}
