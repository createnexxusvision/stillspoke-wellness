import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', session.user.id)
    .single()

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', session.user.id)
    .eq('status', 'active')
    .single()

  const hasWorldAccess = ['grounded', 'sacred'].includes(profile?.membership_tier ?? '')

  return (
    <div className="min-h-screen bg-soil px-6 py-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="font-body text-xs text-ochre tracking-[0.3em] uppercase mb-3">
            Member Dashboard
          </p>
          <h1 className="font-display text-4xl text-cream">
            Welcome back
            {profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}.
          </h1>
          <p className="font-body text-stone mt-2">
            {subscription ? (
              <>
                Active membership:{' '}
                <span className="text-ochre capitalize">{profile?.membership_tier}</span>
              </>
            ) : (
              'Free member'
            )}
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Enter the World */}
          <div className="glass-card p-6 md:col-span-2 lg:col-span-1">
            <h2 className="font-display text-xl text-cream mb-2">Grounded World</h2>
            <p className="font-body text-sm text-stone mb-5">
              Enter the nature sanctuary. Regulate. Rest.
            </p>
            {hasWorldAccess ? (
              <div className="space-y-2">
                <Link href="/world/ocean" className="btn-primary text-sm justify-center w-full">
                  Ocean Shore →
                </Link>
                <Link href="/world/rainforest" className="btn-ghost text-sm justify-center w-full">
                  Rainforest →
                </Link>
              </div>
            ) : (
              <div>
                <p className="font-body text-xs text-stone/70 mb-3">
                  Requires Grounded or Sacred membership.
                </p>
                <Link href="/#services" className="btn-primary text-sm justify-center w-full">
                  Upgrade Membership
                </Link>
              </div>
            )}
          </div>

          {/* Upcoming bookings */}
          <div className="glass-card p-6">
            <h2 className="font-display text-xl text-cream mb-2">Sessions</h2>
            <p className="font-body text-sm text-stone mb-4">
              Your upcoming bookings.
            </p>
            <Link href="#book" className="btn-ghost text-sm justify-center w-full">
              Book a Session
            </Link>
          </div>

          {/* Membership */}
          <div className="glass-card p-6">
            <h2 className="font-display text-xl text-cream mb-2">Membership</h2>
            <p className="font-body text-sm text-stone mb-1 capitalize">
              Plan: <span className="text-ochre">{profile?.membership_tier ?? 'Free'}</span>
            </p>
            {subscription?.current_period_end && (
              <p className="font-body text-xs text-stone/70 mb-4">
                Renews: {new Date(subscription.current_period_end).toLocaleDateString()}
              </p>
            )}
            <Link href="/api/payments/portal" className="btn-ghost text-sm justify-center w-full">
              Manage Billing
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
