import { NextRequest } from 'next/server'
import Stripe from 'stripe'

export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_SECRET_KEY
  if (!secret) {
    return Response.json(
      { error: 'Add STRIPE_SECRET_KEY to .env.local to enable checkout.' },
      { status: 501 },
    )
  }

  const stripe = new Stripe(secret)
  const origin =
    req.headers.get('origin') ||
    process.env.NEXT_PUBLIC_APP_URL ||
    'http://localhost:3000'

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'inr',
            unit_amount: 49900,
            product_data: {
              name: 'RupeeReady Pro — India playbook',
              description: 'One-time INR purchase via Stripe (demo tier for your portfolio).',
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/simulator`,
    })

    return Response.json({ url: session.url })
  } catch (e) {
    console.error('Stripe checkout error:', e)
    return Response.json({ error: 'Checkout failed' }, { status: 500 })
  }
}
