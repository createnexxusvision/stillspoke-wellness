import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { WorldView } from '@/components/world/WorldView'
import type { EnvironmentId } from '@/components/world/WorldCanvas'

const validEnvironments: EnvironmentId[] = ['ocean', 'rainforest']

const environmentMeta: Record<EnvironmentId, { title: string; description: string }> = {
  ocean: {
    title: 'Ocean Shore — Grounded World',
    description: 'Tidal rhythm. Sea horizon. The endless exhale of the ocean.',
  },
  rainforest: {
    title: 'Olympic Rainforest — Grounded World',
    description: 'Moss canopy. Creek whisper. Filtered emerald light.',
  },
}

interface WorldPageProps {
  params: { environment: string }
}

export async function generateMetadata({ params }: WorldPageProps): Promise<Metadata> {
  const env = params.environment as EnvironmentId
  if (!validEnvironments.includes(env)) return {}
  const meta = environmentMeta[env]
  return {
    title: meta.title,
    description: meta.description,
  }
}

export default function WorldPage({ params }: WorldPageProps) {
  const env = params.environment as EnvironmentId

  if (!validEnvironments.includes(env)) {
    notFound()
  }

  return (
    <Suspense fallback={
      <div className="fixed inset-0 bg-soil flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border border-ochre/30 rounded-full animate-[breath_3s_ease-in-out_infinite] mx-auto mb-6" />
          <p className="font-body text-stone text-sm tracking-widest uppercase">
            Entering the world...
          </p>
        </div>
      </div>
    }>
      <WorldView environment={env} />
    </Suspense>
  )
}
