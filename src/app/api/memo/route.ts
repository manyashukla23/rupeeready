import Anthropic from '@anthropic-ai/sdk'
import { buildMemoPrompt } from '@/lib/pricing'
import type { SimulatorState, PricingResult } from '@/types'

const client = new Anthropic()

export async function POST(req: Request) {
  try {
    const { state, pricing }: { state: SimulatorState; pricing: PricingResult } = await req.json()

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: buildMemoPrompt(state, pricing) }],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    return Response.json({ memo: text })
  } catch (err) {
    console.error('Memo generation error:', err)
    return Response.json({ memo: '' }, { status: 500 })
  }
}
