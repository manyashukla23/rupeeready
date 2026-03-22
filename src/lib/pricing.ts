import type { SimulatorState, PricingResult } from '@/types'

export const INR_RATE = 83.5

const ANCHORS = [29,49,79,99,149,199,299,399,499,699,799,999,1299,1499,1999,2499,2999,3999,4999,7999,9999,14999,19999]

const SEG_MULT:  Record<string, number> = { student: 0.04, freelancer: 0.07, smb: 0.12, enterprise: 0.25 }
const TYPE_MULT: Record<string, number> = { saas: 1.0, consumer: 0.85, marketplace: 0.9, ecommerce: 1.1 }

export function computePricing(state: SimulatorState): PricingResult {
  const inr  = Math.round(state.priceUSD * INR_RATE)
  const raw  = inr * (SEG_MULT[state.segment] ?? 0.1) * (TYPE_MULT[state.productType] ?? 1)
  const mid  = ANCHORS.reduce((a, b) => Math.abs(b - raw) < Math.abs(a - raw) ? b : a)
  const lo   = [...ANCHORS].filter(a => a < mid).slice(-1)[0] ?? Math.round(mid * 0.4)
  const hi   = ANCHORS.find(a => a > mid) ?? Math.round(mid * 2)
  const lift = Math.min(Math.round((1 - mid / inr) * 60 + 10), 65)
  const churnRisk = inr > mid * 3 ? 'Very high' : inr > mid * 2 ? 'High' : 'Moderate'
  const annualPlan = mid * 10
  const conf = ({ smb: 89, enterprise: 82, freelancer: 85, student: 74 } as Record<string,number>)[state.segment] ?? 80

  return { inr, mid, lo, hi, annualPlan, lift, churnRisk, conf }
}

/** Live metrics when the user explores a different India monthly price (₹). */
export function metricsForIndiaMid(inr: number, mid: number) {
  const lift = Math.min(Math.round((1 - mid / inr) * 60 + 10), 65)
  const churnRisk = inr > mid * 3 ? 'Very high' : inr > mid * 2 ? 'High' : 'Moderate'
  const annualPlan = mid * 10
  return { lift, churnRisk, annualPlan }
}

export function pricingWithAdjustedMid(base: PricingResult, newMid: number): PricingResult {
  const { lift, churnRisk, annualPlan } = metricsForIndiaMid(base.inr, newMid)
  return { ...base, mid: newMid, lift, churnRisk, annualPlan }
}

export function getInsight(state: SimulatorState, p: PricingResult): string {
  const name = state.productName
  const annual = p.annualPlan.toLocaleString('en-IN')
  const perMo  = Math.round(p.annualPlan / 12).toLocaleString('en-IN')
  if (state.segment === 'enterprise') return `${name}'s enterprise segment in India is less price-sensitive but fiercely process-driven. INR billing with GST invoicing isn't a nice-to-have — it's a procurement unlock that determines whether you even get evaluated.`
  if (state.segment === 'student')    return `Students won't pay ₹${p.mid}/mo until they're deeply hooked. Lead with a generous free tier and convert on a ₹${p.lo}/mo student plan. Paid conversion comes after habit formation, not before.`
  if (state.segment === 'smb')        return `₹${p.mid}/mo sits in the "considered but accessible" band for Indian SMBs. Offer ₹${annual}/year (₹${perMo}/mo effective) as your anchor — it reduces churn and dramatically increases LTV for this segment.`
  return `Enable UPI checkout on day one — it's the difference between 40% and 80% checkout completion for Indian freelancers. Test ₹${p.lo} vs ₹${p.mid} with a 7-day free trial to find your exact conversion sweet spot.`
}

export function getBillingRec(state: SimulatorState): string {
  if (state.segment === 'enterprise') return 'Quarterly INR invoices with GST are the enterprise standard in India. Monthly billing creates too much procurement friction for larger teams.'
  if (state.segment === 'student')    return 'Monthly-only works for students — annual upfront is too high a commitment. A ₹99/semester plan dramatically outperforms standard monthly pricing.'
  if (state.segment === 'smb')        return 'Make annual your highlighted default — Indian SMBs prefer predictable costs and will choose the annual plan when it\'s clearly presented with a savings callout.'
  return 'Offer monthly and annual. Anchor to annual with a bold "Save ₹X/year" callout. Freelancers respond well to concrete savings numbers, not percentage discounts.'
}

export function buildMemoPrompt(state: SimulatorState, p: PricingResult): string {
  const segLabel  = ({ student: 'students', freelancer: 'freelancers', smb: 'SMBs and startups', enterprise: 'enterprise buyers' } as Record<string,string>)[state.segment] ?? 'users'
  const typeLabel = ({ saas: 'SaaS product', consumer: 'consumer app', marketplace: 'marketplace platform', ecommerce: 'e-commerce product' } as Record<string,string>)[state.productType] ?? 'product'

  return `You are a senior product strategist specializing in India market expansion. Write a sharp, direct PM pricing memo — no fluff, no generic advice.

Product: ${state.productName} (${typeLabel})
Target segment in India: ${segLabel}
Current US price: $${state.priceUSD}/month (${state.billing})
Recommended India price: ₹${p.mid}/month
Entry tier: ₹${p.lo} | Premium tier: ₹${p.hi}
Annual plan: ₹${p.annualPlan.toLocaleString('en-IN')}/year
INR equivalent of US price: ₹${p.inr.toLocaleString('en-IN')}
Expected signup lift: +${p.lift}%
Churn risk at US price: ${p.churnRisk}

Write exactly these 5 sections. Each section: 3-5 sharp, opinionated sentences. Use ₹ symbols. Reference real Indian market dynamics.

PROBLEM
RECOMMENDATION  
RISKS
EXPERIMENT
SUCCESS METRICS

No preamble. Start directly with PROBLEM.`
}
