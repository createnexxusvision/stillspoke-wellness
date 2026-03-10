'use client'

import { Music2 } from 'lucide-react'

interface WorldMusicPlayerProps {
  muted: boolean
}

export function WorldMusicPlayer({ muted }: WorldMusicPlayerProps) {
  // Simplified display — actual audio managed by MusicPlayer component
  return (
    <div className="flex items-center gap-2">
      <Music2 size={13} className="text-ochre shrink-0" />
      <span className="font-body text-xs text-stone truncate">
        {muted ? 'Sound off' : 'Ambient sound active'}
      </span>
    </div>
  )
}
