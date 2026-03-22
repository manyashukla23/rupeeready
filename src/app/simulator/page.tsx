'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Nav from '@/components/Nav'
import { encodeSimulatorState } from '@/lib/share'
import type { SimulatorState, ProductType, Segment, Billing } from '@/types'

const PRODUCT_OPTS: { val: ProductType; label: string; sub: string }[] = [
  { val: 'saas',       label: 'SaaS / B2B software',  sub: 'Tools, platforms, APIs'        },
  { val: 'consumer',   label: 'Consumer app',           sub: 'Mobile, web, subscription'    },
  { val: 'marketplace',label: 'Marketplace',            sub: 'Two-sided, commissions'        },
  { val: 'ecommerce',  label: 'E-commerce / D2C',       sub: 'Physical or digital goods'    },
]
const SEGMENT_OPTS: { val: Segment; label: string; sub: string }[] = [
  { val: 'student',    label: 'Students / individuals', sub: 'Personal use, low budgets'    },
  { val: 'freelancer', label: 'Freelancers / creators', sub: 'Self-employed, value ROI'     },
  { val: 'smb',        label: 'SMBs / startups',        sub: 'Small teams, lean budgets'   },
  { val: 'enterprise', label: 'Mid-market / enterprise',sub: 'Procurement-led buying'      },
]
const BILLING_OPTS: { val: Billing; label: string; sub: string }[] = [
  { val: 'monthly', label: 'Monthly billing', sub: 'Pay as you go'           },
  { val: 'annual',  label: 'Annual billing',  sub: 'Paid upfront, discounted' },
]

const HINTS = [
  'SaaS, consumer apps, and marketplaces have very different price tolerances in India.',
  'Indian market behavior varies wildly by segment — a freelancer and an enterprise buyer are in completely different universes.',
  'Enter your most common paid plan. We\'ll calculate the India equivalent.',
  'We\'ll use this to personalize your PM memo and make it ready to share.',
]

export default function SimulatorPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [state, setState] = useState<SimulatorState>({
    productType: '', segment: '', billing: '', priceUSD: 0, productName: '',
  })

  const update = <K extends keyof SimulatorState>(k: K, v: SimulatorState[K]) =>
    setState(prev => ({ ...prev, [k]: v }))

  const canNext = () => {
    if (step === 1) return !!state.productType
    if (step === 2) return !!state.segment
    if (step === 3) return state.priceUSD > 0 && !!state.billing
    if (step === 4) return state.productName.trim().length > 0
    return false
  }

  const next = () => {
    if (step < 4) { setStep(s => s + 1); return }
    router.push('/r/' + encodeSimulatorState(state))
  }

  function OptCard<T extends string>({ val, label, sub, field, current }: { val: T; label: string; sub: string; field: keyof SimulatorState; current: string }) {
    const sel = current === val
    return (
      <div onClick={() => update(field, val as SimulatorState[typeof field])} style={{
        border: sel ? '1.5px solid var(--moss)' : '1px solid var(--linen2)',
        borderRadius: 12, padding: '16px 18px', cursor: 'pointer',
        background: sel ? 'rgba(74,103,65,0.08)' : 'var(--cream)',
        transition: 'all 0.15s',
      }}
        onMouseEnter={e => { if (!sel) e.currentTarget.style.borderColor = 'var(--sage)' }}
        onMouseLeave={e => { if (!sel) e.currentTarget.style.borderColor = 'var(--linen2)' }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--forest)', marginBottom: 3 }}>{label}</div>
        <div style={{ fontSize: 12, color: 'var(--stone)' }}>{sub}</div>
      </div>
    )
  }

  return (
    <>
      <Nav />
      <div style={{ minHeight: '100vh', background: 'var(--linen)', paddingTop: 100, paddingBottom: 60, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* header */}
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 14 }}>Pricing simulator</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px,5vw,56px)', color: 'var(--forest)', marginBottom: 10 }}>
            Let's find your India price
          </h1>
          <p style={{ fontSize: 16, color: 'var(--stone)', maxWidth: 440 }}>
            Answer 4 quick questions. We'll generate your full India pricing strategy.
          </p>
        </div>

        {/* progress */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 36, width: '100%', maxWidth: 600 }}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 2,
              background: i <= step ? 'var(--moss)' : 'var(--linen2)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>

        {/* card */}
        <div style={{ width: '100%', maxWidth: 600, background: 'var(--cream)', borderRadius: 20, border: '1px solid var(--linen2)', overflow: 'hidden' }}>
          {/* card top */}
          <div style={{ background: 'var(--forest)', padding: '22px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--sage2)' }}>RupeeReady</span>
            <span style={{ fontSize: 12, color: 'var(--sage)', opacity: 0.7 }}>Step {step} of 4</span>
          </div>

          {/* card body */}
          <div style={{ padding: '36px 32px' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, color: 'var(--forest)', marginBottom: 6, lineHeight: 1.2 }}>
              {['What kind of product do you sell?', 'Who\'s your primary customer?', 'What\'s your current US price?', 'What\'s your product called?'][step - 1]}
            </div>
            <div style={{ fontSize: 14, color: 'var(--stone)', marginBottom: 28, lineHeight: 1.55 }}>{HINTS[step - 1]}</div>

            {/* Step 1 */}
            {step === 1 && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
                {PRODUCT_OPTS.map(o => <OptCard key={o.val} {...o} field="productType" current={state.productType} />)}
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
                {SEGMENT_OPTS.map(o => <OptCard key={o.val} {...o} field="segment" current={state.segment} />)}
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <>
                <label style={{ fontSize: 13, color: 'var(--stone)', display: 'block', marginBottom: 8 }}>Monthly price in USD ($)</label>
                <input
                  type="number" placeholder="e.g. 49" min={1} max={50000}
                  value={state.priceUSD || ''}
                  onChange={e => update('priceUSD', parseFloat(e.target.value) || 0)}
                  style={{
                    width: '100%', padding: '13px 16px', border: '1px solid var(--linen2)',
                    borderRadius: 10, fontSize: 20, fontFamily: 'var(--font-sans)',
                    background: 'var(--cream)', color: 'var(--forest)', outline: 'none',
                    marginBottom: 20, transition: 'border-color 0.15s',
                  }}
                  onFocus={e => (e.target.style.borderColor = 'var(--moss)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--linen2)')}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
                  {BILLING_OPTS.map(o => <OptCard key={o.val} {...o} field="billing" current={state.billing} />)}
                </div>
              </>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <>
                <label style={{ fontSize: 13, color: 'var(--stone)', display: 'block', marginBottom: 8 }}>Product or company name</label>
                <input
                  type="text" placeholder="e.g. Notion, Loom, your app..."
                  value={state.productName}
                  onChange={e => update('productName', e.target.value)}
                  style={{
                    width: '100%', padding: '13px 16px', border: '1px solid var(--linen2)',
                    borderRadius: 10, fontSize: 18, fontFamily: 'var(--font-sans)',
                    background: 'var(--cream)', color: 'var(--forest)', outline: 'none',
                    marginBottom: 24, transition: 'border-color 0.15s',
                  }}
                  onFocus={e => (e.target.style.borderColor = 'var(--moss)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--linen2)')}
                />
              </>
            )}

            {/* footer */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 24, borderTop: '1px solid var(--linen2)' }}>
              <button onClick={() => step > 1 ? setStep(s => s - 1) : router.push('/')} style={{
                background: 'transparent', color: 'var(--stone)', border: '1px solid var(--linen2)',
                padding: '11px 20px', borderRadius: 8, fontSize: 14,
                fontFamily: 'var(--font-sans)', cursor: 'pointer',
              }}>
                {step === 1 ? '← Home' : '← Back'}
              </button>
              <button onClick={next} disabled={!canNext()} style={{
                background: canNext() ? 'var(--forest)' : 'var(--linen2)',
                color: canNext() ? 'var(--sage2)' : 'var(--stone)',
                border: 'none', padding: '12px 26px', borderRadius: 8,
                fontSize: 14, fontFamily: 'var(--font-sans)', fontWeight: 500,
                cursor: canNext() ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', gap: 6,
                transition: 'all 0.15s',
              }}>
                {step === 4 ? 'Generate my strategy →' : 'Next →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
