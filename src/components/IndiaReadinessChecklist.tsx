import type { SimulatorState } from '@/types'

export type ChecklistRow = { ok: boolean; label: string; stripe?: string }

export function getIndiaReadinessRows(state: SimulatorState): ChecklistRow[] {
  return [
    {
      ok: true,
      label: 'Localized monthly price vs naive USD→INR parity',
      stripe: 'Stripe Billing supports multi-currency and INR prices on the same product.',
    },
    {
      ok: false,
      label: 'UPI and local payment methods at checkout',
      stripe: 'Stripe enables UPI Intent, cards, and wallets — critical for Indian completion rates.',
    },
    {
      ok: false,
      label: 'GST-ready invoicing and tax IDs on INR charges',
      stripe: 'Stripe Tax and invoicing help you issue compliant GST documentation.',
    },
    {
      ok: false,
      label: 'Customers see prices and pay in INR (not silent USD conversion)',
      stripe: 'Presentment in INR with Adaptive Pricing reduces drop-off at pay.',
    },
    {
      ok: state.segment === 'smb' || state.segment === 'freelancer',
      label: 'Annual plan surfaced with a clear “save ₹X” callout',
      stripe: 'Use Checkout or Billing trials to highlight annual vs monthly.',
    },
    {
      ok: state.segment === 'enterprise',
      label: 'Procurement-friendly cadence (quarterly / INR PO)',
      stripe: 'Invoicing plus flexible payment methods fits enterprise finance teams.',
    },
    {
      ok: false,
      label: 'Data residency / vendor trust story for regulated teams',
      stripe: 'Pair your compliance narrative with documented security and uptime.',
    },
  ]
}

export function readinessScore(rows: ChecklistRow[]): number {
  const n = rows.filter(r => r.ok).length
  return Math.round((n / rows.length) * 100)
}

export default function IndiaReadinessChecklist({ state }: { state: SimulatorState }) {
  const rows = getIndiaReadinessRows(state)
  const score = readinessScore(rows)
  return (
    <div style={{ marginTop: 32, background: 'var(--linen)', borderRadius: 20, border: '1px solid var(--linen2)', overflow: 'hidden' }}>
      <div style={{ padding: '22px 28px', borderBottom: '1px solid var(--linen2)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 8 }}>India launch readiness</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, color: 'var(--forest)', margin: 0, lineHeight: 1.2 }}>Stripe-shaped gaps in your go-live checklist</h2>
          <p style={{ fontSize: 14, color: 'var(--stone)', marginTop: 8, maxWidth: 560, lineHeight: 1.55 }}>
            Pricing is one lever. UPI, GST, and INR billing are the operational unlocks most US teams forget — and where Stripe&apos;s India stack is designed to help.
          </p>
        </div>
        <div style={{
          minWidth: 100, textAlign: 'center', padding: '14px 18px', borderRadius: 14,
          background: score >= 60 ? 'rgba(74,103,65,0.12)' : 'rgba(201,168,76,0.15)', border: '1px solid var(--linen2)',
        }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 36, color: 'var(--forest)', lineHeight: 1 }}>{score}</div>
          <div style={{ fontSize: 11, color: 'var(--stone)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Score</div>
        </div>
      </div>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {rows.map((row, i) => (
          <li key={i} style={{
            padding: '16px 28px', borderBottom: i < rows.length - 1 ? '1px solid var(--linen2)' : 'none',
            display: 'grid', gridTemplateColumns: '28px 1fr', gap: 14, alignItems: 'start',
          }}>
            <span style={{
              width: 22, height: 22, borderRadius: 6, marginTop: 2,
              border: row.ok ? 'none' : '2px solid var(--linen2)',
              background: row.ok ? 'var(--moss)' : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--cream)', fontSize: 13, fontWeight: 700,
            }}>{row.ok ? '✓' : ''}</span>
            <div>
              <div style={{ fontSize: 15, color: 'var(--forest)', fontWeight: 500, lineHeight: 1.4 }}>{row.label}</div>
              {row.stripe && (
                <div style={{ fontSize: 13, color: 'var(--stone)', marginTop: 6, lineHeight: 1.55 }}>{row.stripe}</div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
