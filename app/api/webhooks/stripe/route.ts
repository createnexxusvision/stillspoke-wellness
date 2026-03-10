import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createAdminClient } from '@/lib/supabase/admin'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

const PLAN_TIERS: Record<string, string> = {
  [process.env.STRIPE_PRICE_ROOTED ?? '']: 'rooted',
  [process.env.STRIPE_PRICE_GROUNDED ?? '']: 'grounded',
  [process.env.STRIPE_PRICE_SACRED ?? '']: 'sacred',
}

// CRITICAL: Return 200 fast — process asynchronously to avoid webhook timeouts
export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  // Return 200 immediately — idempotent processing below
  // (Supabase client is async, won't block response)
  processWebhookEvent(event).catch((err) => {
    console.error('Webhook processing error:', err)
  })

  return NextResponse.json({ received: true }, { status: 200 })
}

async function processWebhookEvent(event: Stripe.Event) {
  const supabase = createAdminClient()

  // Idempotency check — skip if already processed
  const eventId = event.id
  const { data: existing } = await supabase
    .from('stripe_events')
    .select('id')
    .eq('stripe_event_id', eventId)
    .single()

  if (existing) return // Already processed

  // Record event (idempotency)
  await supabase
    .from('stripe_events')
    .insert({ stripe_event_id: eventId, type: event.type, processed: false })

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const userId = session.metadata?.user_id
      const plan = session.metadata?.plan

      if (!userId) break

      if (session.mode === 'subscription' && session.subscription && plan) {
        const tier = PLAN_TIERS[plan] ?? plan

        await supabase.from('subscriptions').upsert({
          user_id: userId,
          stripe_subscription_id: session.subscription as string,
          status: 'active',
          plan: tier,
          current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        })

        await supabase
          .from('profiles')
          .update({ membership_tier: tier })
          .eq('id', userId)
      }

      // Log payment
      await supabase.from('payments').insert({
        user_id: userId,
        provider: 'stripe',
        external_id: session.payment_intent as string ?? session.id,
        amount_cents: session.amount_total,
        currency: session.currency,
        status: 'succeeded',
        metadata: { plan, session_id: session.id },
      })
      break
    }

    case 'customer.subscription.updated': {
      const sub = event.data.object as Stripe.Subscription
      const userId = sub.metadata?.user_id
      if (!userId) break

      const priceId = sub.items.data[0]?.price.id
      const tier = PLAN_TIERS[priceId] ?? 'free'

      await supabase
        .from('subscriptions')
        .update({
          status: sub.status,
          current_period_end: new Date(sub.current_period_end * 1000).toISOString(),
          cancel_at_period_end: sub.cancel_at_period_end,
        })
        .eq('stripe_subscription_id', sub.id)

      if (sub.status === 'active') {
        await supabase
          .from('profiles')
          .update({ membership_tier: tier })
          .eq('id', userId)
      }
      break
    }

    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription
      const userId = sub.metadata?.user_id
      if (!userId) break

      await supabase
        .from('subscriptions')
        .update({ status: 'canceled' })
        .eq('stripe_subscription_id', sub.id)

      await supabase
        .from('profiles')
        .update({ membership_tier: 'free' })
        .eq('id', userId)
      break
    }
  }

  // Mark event as processed
  await supabase
    .from('stripe_events')
    .update({ processed: true })
    .eq('stripe_event_id', eventId)
}
