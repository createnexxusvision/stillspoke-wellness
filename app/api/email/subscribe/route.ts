import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'
import { createClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/security/ratelimit'

const subscribeSchema = z.object({
  email: z.string().email('Invalid email address').max(254),
  name: z.string().max(100).optional(),
  interests: z.array(z.string()).optional(),
})

const resend = new Resend(process.env.RESEND_API_KEY!)

export async function POST(request: NextRequest) {
  // Rate limiting — 3 signups per IP per hour
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown'
  const limited = await checkRateLimit(`email-subscribe:${ip}`, 3, '1h')
  if (limited) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const result = subscribeSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json(
      { error: result.error.errors[0]?.message ?? 'Invalid input' },
      { status: 400 }
    )
  }

  const { email, name } = result.data
  const supabase = createClient()

  // Check for existing subscriber
  const { data: existing } = await supabase
    .from('subscribers')
    .select('id, confirmed')
    .eq('email', email)
    .single()

  if (existing?.confirmed) {
    return NextResponse.json(
      { error: 'You\'re already part of the community.' },
      { status: 409 }
    )
  }

  // Upsert subscriber
  const { error: dbError } = await supabase
    .from('subscribers')
    .upsert(
      { email, name: name ?? null, confirmed: false },
      { onConflict: 'email' }
    )

  if (dbError) {
    console.error('Subscriber DB error:', dbError.message)
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }

  // Send welcome email via Resend
  const emailResult = await resend.emails.send({
    from: 'Danny at StillSpoke <hello@stillspokewellness.com>',
    to: [email],
    subject: 'You\'ve joined The Still 🌱',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="background:#1a1208;color:#f5f0e8;font-family:'Georgia',serif;margin:0;padding:40px 20px;">
          <div style="max-width:520px;margin:0 auto;">
            <p style="font-size:11px;letter-spacing:0.3em;text-transform:uppercase;color:#c4902a;margin-bottom:32px;">
              StillSpoke Wellness
            </p>
            <h1 style="font-size:2.2rem;font-weight:300;line-height:1.2;margin-bottom:24px;color:#f5f0e8;">
              Welcome${name ? `, ${name}` : ''}.<br>
              <em style="color:#8fab7e;">You belong here.</em>
            </h1>
            <p style="font-size:1rem;line-height:1.75;color:#a89a8a;margin-bottom:20px;">
              You've joined The Still — a newsletter that arrives when the season
              shifts, when something is worth saying, not on a relentless schedule.
            </p>
            <p style="font-size:1rem;line-height:1.75;color:#a89a8a;margin-bottom:32px;">
              From Danny: <em style="color:#f5f0e8;">"Grounding is not a fix. It's a return.
              I'm glad you're here."</em>
            </p>
            <div style="border-top:1px solid #2d3d2a;padding-top:24px;margin-top:24px;">
              <p style="font-size:0.8rem;color:#6b5b4e;">
                You can unsubscribe any time. We never sell your information.
                StillSpoke Wellness LLC · All rights reserved.
              </p>
            </div>
          </div>
        </body>
      </html>
    `,
  })

  if (emailResult.error) {
    console.error('Resend error:', emailResult.error)
    // Don't fail the subscription — log but continue
  }

  return NextResponse.json({ success: true }, { status: 201 })
}
