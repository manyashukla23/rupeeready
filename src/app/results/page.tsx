'use client'

import { Suspense, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import ResultsClient from '@/components/ResultsClient'
import type { SimulatorState } from '@/types'

function ResultsInner() {
  const params = useSearchParams()
  const state = useMemo((): SimulatorState | null => {
    const raw = params.get('state')
    if (!raw) return null
    try {
      return JSON.parse(decodeURIComponent(raw)) as SimulatorState
    } catch {
      return null
    }
  }, [params])

  if (!state || !state.productType || !state.segment || !state.billing) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cream)', padding: 24 }}>
        <div style={{ textAlign: 'center', maxWidth: 360 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, color: 'var(--forest)', marginBottom: 10 }}>No strategy loaded</div>
          <p style={{ fontSize: 14, color: 'var(--stone)', marginBottom: 22, lineHeight: 1.55 }}>Run the simulator first, or open a valid share link from RupeeReady.</p>
          <Link href="/simulator" style={{ display: 'inline-block', background: 'var(--forest)', color: 'var(--sage2)', padding: '12px 22px', borderRadius: 8, fontSize: 14, textDecoration: 'none', fontFamily: 'var(--font-sans)' }}>
            Start simulator →
          </Link>
        </div>
      </div>
    )
  }

  return <ResultsClient state={state} />
}

export default function ResultsPage() {
  return (
    <Suspense fallback={(
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cream)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 36, height: 36, border: '2px solid var(--linen2)', borderTopColor: 'var(--moss)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
          <div style={{ color: 'var(--stone)', fontSize: 14 }}>Loading your strategy...</div>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )}>
      <ResultsInner />
    </Suspense>
  )
}
