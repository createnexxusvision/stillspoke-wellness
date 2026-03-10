import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import Stripe from 'stripe'
import { createClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/security/ratelimit'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

const PRICE_IDS: Record<string, string> = {
  rooted: process.env.STRIPE_PRICE_ROOTED!,
  grounded: process.env.STRIPE_PRICE_GROUNDED!,
  sacred: process.env.STRIPE_PRICE_SACRED!,
  session: process.env.STRIPE_PRICE_SESSION!,
  dropin: process.env.STRIPE_PRICE_DROPIN!,
}

const sessionSchema = z.object({
  plan: z.enum(['rooted', 'grounded', 'sacred', 'session', 'dropin']),
  successUrl: z.string().url().optional(),
  cancelUrl: z.string().url().optional(),
})

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown'
  const limited = await checkRateLimit(`payment-session:${ip}`, 10, '15m')
  if (limited) {
    return NextResponse.json({ error: 'Rate limit exceeded.' }, { status: 429 })
  }

  // Auth check
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const result = sessionSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json({ error: 'Invalid plan.' }, { status: 400 })
  }

  const { plan, successUrl, cancelUrl } = result.data
  const priceId = PRICE_IDS[plan]

  if (!priceId) {
    return NextResponse.json({ error: 'Plan not available.' }, { status: 400 })
  }

  // Get or create Stripe customer
  const { data: profile } = await supabase
    .from('profiles')
    .select('stripe_customer_id, email')
    .eq('id', session.user.id)
    .single()

  let customerId = profile?.stripe_customer_id

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: session.user.email ?? profile?.email,
      metadata: { supabase_user_id: session.user.id },
    })
    customerId = customer.id

    await supabase
      .from('profiles')
      .update({ stripe_customer_id: customerId })
      .eq('id', session.user.id)
  }

  const isSubscription = ['rooted', 'grounded', 'sacred'].includes(plan)
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://stillspokewellness.com'

  const checkoutSession = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: isSubscription ? 'subscription' : 'payment',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl ?? `${baseUrl}/dashboard?payment=success`,
    cancel_url: cancelUrl ?? `${baseUrl}/#services`,
    allow_promotion_codes: true,
    billing_address_collection: 'auto',
    customer_update: { address: 'auto' },
    metadata: {
      user_id: session.user.id,
      plan,
    },
    subscription_data: isSubscription
      ? { metadata: { user_id: session.user.id, plan } }
      : undefined,
  })

  return NextResponse.json({ url: checkoutSession.url }, { status: 200 })
}
