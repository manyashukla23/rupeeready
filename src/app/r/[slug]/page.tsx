'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import ResultsClient from '@/components/ResultsClient'
import { decodeSimulatorState } from '@/lib/share'

export default function SharedResultsPage() {
  const params = useParams()
  const slug = typeof params.slug === 'string' ? params.slug : Array.isArray(params.slug) ? params.slug[0] ?? '' : ''

  const state = useMemo(() => decodeSimulatorState(slug), [slug])

  if (!state || !state.productType || !state.segment || !state.billing) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cream)', padding: 24 }}>
        <div style={{ textAlign: 'center', maxWidth: 400 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, color: 'var(--forest)', marginBottom: 10 }}>Link expired or invalid</div>
          <p style={{ fontSize: 14, color: 'var(--stone)', marginBottom: 22, lineHeight: 1.55 }}>
            This share URL doesn&apos;t decode to a full simulator run. Ask for a fresh link or run the simulator yourself.
          </p>
          <Link href="/simulator" style={{ display: 'inline-block', background: 'var(--forest)', color: 'var(--sage2)', padding: '12px 22px', borderRadius: 8, fontSize: 14, textDecoration: 'none', fontFamily: 'var(--font-sans)' }}>
            Run simulator →
          </Link>
        </div>
      </div>
    )
  }

  return <ResultsClient state={state} />
}
