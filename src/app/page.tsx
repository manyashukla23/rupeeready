'use client'
import Link from 'next/link'
import Nav from '@/components/Nav'
import { useEffect, useRef } from 'react'

const MARQUEE_ITEMS = [
  ['$49/mo US price', '= ₹4,085 — and nobody will pay it'],
  ['UPI processes', 'more transactions than Visa in India'],
  ['₹499/month', 'is the sweet spot for Indian SMBs'],
  ["India's SaaS market", 'will hit $50B by 2030'],
  ['Lower pricing', 'unlocks volume, not just sympathy'],
  ['Trust before features', '— buyers ask "will you stay in India?"'],
]

const TRUTHS = [
  { n: '01', title: 'Currency conversion is not a pricing strategy', body: '$49 → ₹4,085 isn\'t pricing. Indian users anchor to local benchmarks. Notion is ₹500. Zoom is ₹1,300. Your price needs to live in that world, not yours.' },
  { n: '02', title: 'Card-only checkout loses 40% of signups', body: 'India runs on UPI — a real-time rail that processes more than Visa. If your checkout doesn\'t speak UPI, you\'re handing conversions to competitors who do.' },
  { n: '03', title: 'Cheaper pricing unlocks scale, not sympathy', body: '₹499 reaching 10,000 users outperforms ₹4,000 reaching 600 in almost every LTV model. The companies that understand this win. The rest call it charity.' },
  { n: '04', title: 'Trust is a bigger barrier than price', body: 'Indian buyers ask "will this company still serve India next year?" before asking about features. INR billing, local support, and brand presence signal real commitment.' },
]

const STEPS = [
  { n: '1', tag: 'Free forever', tagStyle: { background: '#C8D9A8', color: '#2D4A2D' }, title: 'Tell us about your product', body: 'What you sell, who it\'s for, and what you charge in the US. No signup needed. 60 seconds.' },
  { n: '2', tag: 'AI personas', tagStyle: { background: 'rgba(200,217,168,0.25)', color: '#C8D9A8' }, title: 'Meet your Indian users', body: 'Five real Indian archetypes — from a student in Pune to an SMB owner in Surat — react to your pricing in their own words.' },
  { n: '3', tag: 'Shareable memo', tagStyle: { background: 'rgba(201,168,76,0.2)', color: '#E8CA7A' }, title: 'Get your India playbook', body: 'Price bands, billing advice, payment guidance, and an AI-generated PM memo ready to share with your team.' },
]

export default function Home() {
  const fadeRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12 }
    )
    fadeRefs.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const addRef = (el: HTMLElement | null, i: number) => { fadeRefs.current[i] = el }

  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '110px 60px 72px',
        position: 'relative', overflow: 'hidden',
        background: 'var(--night)',
      }}>
        {/* giant watermark */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-44%, -52%)',
          fontFamily: 'var(--font-serif)', fontSize: '42vw', lineHeight: 1,
          color: 'rgba(142,175,110,0.06)', pointerEvents: 'none', userSelect: 'none',
        }}>₹</div>

        {/* live tag */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 7,
          background: 'rgba(74,103,65,0.35)', border: '1px solid rgba(143,175,110,0.3)',
          color: 'var(--sage)', borderRadius: 99, padding: '6px 14px',
          fontSize: 12, fontWeight: 500, marginBottom: 32, width: 'fit-content',
        }}>
          <span style={{ width: 7, height: 7, background: 'var(--sage)', borderRadius: '50%', animation: 'pulse 2s ease-in-out infinite' }} />
          India's internet market growing 3× faster than the US
        </div>

        <h1 style={{
          fontFamily: 'var(--font-serif)', fontSize: 'clamp(44px,7.5vw,96px)',
          fontWeight: 400, lineHeight: 1.03, letterSpacing: '-0.02em',
          color: 'var(--cream)', maxWidth: 880, marginBottom: 28,
        }}>
          Your US pricing<br />
          will{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>quietly kill</em>
          <br />your India launch.
        </h1>

        <p style={{
          fontSize: 18, color: 'var(--sage)', maxWidth: 500,
          lineHeight: 1.68, marginBottom: 44, fontWeight: 300,
        }}>
          1.4 billion people. The world's fastest-growing digital economy.
          Most US companies get the pricing completely wrong. Fix it in 3 minutes.
        </p>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <Link href="/simulator" style={{
            background: 'var(--gold)', color: 'var(--night)', border: 'none',
            padding: '14px 30px', borderRadius: 8, fontSize: 15,
            fontFamily: 'var(--font-sans)', fontWeight: 500, cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none',
            transition: 'transform 0.15s, box-shadow 0.15s',
          }}>
            Check my India pricing →
          </Link>
          <button style={{
            background: 'transparent', color: 'var(--sage2)',
            border: '1px solid rgba(200,217,168,0.3)', padding: '14px 24px',
            borderRadius: 8, fontSize: 15, fontFamily: 'var(--font-sans)',
            cursor: 'pointer', transition: 'background 0.15s',
          }}>
            See how it works
          </button>
        </div>

        {/* stats strip */}
        <div style={{
          display: 'flex', gap: 0, marginTop: 80,
          borderTop: '1px solid rgba(200,217,168,0.15)', paddingTop: 40,
        }}>
          {[
            { n: '780M+', l: 'internet users in India\nmore than the US × 2' },
            { n: '88%',   l: 'of US SaaS expansions\nfail on pricing, not product' },
            { n: '10B',   l: 'UPI transactions/month\nIndia doesn\'t use credit cards' },
          ].map((s, i) => (
            <div key={i} style={{
              flex: 1, paddingRight: 48,
              borderLeft: i > 0 ? '1px solid rgba(200,217,168,0.15)' : 'none',
              paddingLeft: i > 0 ? 48 : 0,
            }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 44, color: 'var(--gold)', lineHeight: 1, marginBottom: 7 }}>{s.n}</div>
              <div style={{ fontSize: 13, color: 'var(--sage)', lineHeight: 1.5, whiteSpace: 'pre-line' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background: 'var(--forest)', padding: '14px 0', overflow: 'hidden', borderBottom: '1px solid rgba(143,175,110,0.2)' }}>
        <div style={{ display: 'flex', width: 'max-content', animation: 'marquee 32s linear infinite' }}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(([bold, rest], i) => (
            <span key={i} style={{ whiteSpace: 'nowrap', padding: '0 36px', fontSize: 13, color: 'rgba(200,217,168,0.55)', display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ width: 4, height: 4, background: 'var(--gold)', borderRadius: '50%', flexShrink: 0 }} />
              <strong style={{ color: 'var(--sage2)', fontWeight: 500 }}>{bold}</strong>
              {' '}{rest}
            </span>
          ))}
        </div>
      </div>

      {/* ── TRUTHS ── */}
      <section ref={el => addRef(el, 0)} className="fade-up" style={{ padding: '100px 60px', background: 'var(--cream)' }}>
        <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 20 }}>The hard truths</div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px,4vw,50px)', maxWidth: 580, lineHeight: 1.12, marginBottom: 56, color: 'var(--forest)' }}>
          Things US companies get badly wrong about India
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--linen2)', border: '1px solid var(--linen2)', borderRadius: 18, overflow: 'hidden' }}>
          {TRUTHS.map(t => (
            <div key={t.n} style={{ background: 'var(--cream)', padding: '36px 40px', transition: 'background 0.2s', cursor: 'default' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--linen)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--cream)')}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 52, color: 'rgba(74,103,65,0.18)', lineHeight: 1, marginBottom: 18 }}>{t.n}</div>
              <div style={{ fontSize: 17, fontWeight: 500, marginBottom: 10, lineHeight: 1.3, color: 'var(--forest)' }}>{t.title}</div>
              <div style={{ fontSize: 14, color: 'var(--stone)', lineHeight: 1.68 }}>{t.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section ref={el => addRef(el, 1)} className="fade-up" style={{ padding: '100px 60px', background: 'var(--forest)' }}>
        <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--sage)', marginBottom: 20, opacity: 0.7 }}>The process</div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px,4vw,50px)', color: 'var(--cream)', maxWidth: 540, lineHeight: 1.12, marginBottom: 60 }}>
          From US price to{' '}
          <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>India-ready</em>
          {' '}strategy in 3 minutes
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {STEPS.map((s, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(200,217,168,0.1)', borderRadius: 16, padding: '32px 28px', transition: 'background 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.07)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(200,217,168,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: 'var(--sage)', marginBottom: 28, ...(i === 0 ? { background: 'var(--gold)', borderColor: 'var(--gold)', color: 'var(--night)' } : {}) }}>
                {s.n}
              </div>
              <div style={{ fontSize: 17, fontWeight: 500, color: 'var(--cream)', marginBottom: 10 }}>{s.title}</div>
              <div style={{ fontSize: 14, color: 'rgba(200,217,168,0.55)', lineHeight: 1.68 }}>{s.body}</div>
              <span style={{ display: 'inline-block', marginTop: 22, fontSize: 11, padding: '4px 11px', borderRadius: 99, fontWeight: 500, ...s.tagStyle }}>{s.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section style={{ padding: '100px 60px', borderTop: '1px solid var(--linen2)', borderBottom: '1px solid var(--linen2)', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 740, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 88, color: 'var(--sage)', lineHeight: 0.45, marginBottom: 24 }}>"</div>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(22px,3.5vw,38px)', lineHeight: 1.28, marginBottom: 28, color: 'var(--forest)' }}>
            We were charging ₹3,200 a month and wondering why India wasn't converting. Turns out we were priced like enterprise software for users comparing us to Notion at ₹500.
          </p>
          <div style={{ fontSize: 14, color: 'var(--stone)' }}>— Head of growth, US SaaS company · Post-India launch</div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '120px 60px', textAlign: 'center', background: 'var(--forest)' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px,6vw,76px)', color: 'var(--cream)', lineHeight: 1.08, marginBottom: 18 }}>
          Ready to actually<br />win India?
        </h2>
        <p style={{ fontSize: 18, color: 'var(--sage)', marginBottom: 44, fontWeight: 300 }}>
          Your India pricing strategy in under 3 minutes. Free, no signup.
        </p>
        <Link href="/simulator" style={{
          background: 'var(--gold)', color: 'var(--night)', border: 'none',
          padding: '17px 40px', borderRadius: 9, fontSize: 16,
          fontFamily: 'var(--font-sans)', fontWeight: 500,
          textDecoration: 'none', display: 'inline-block',
          transition: 'transform 0.15s, box-shadow 0.15s',
        }}>
          Check my pricing — it's free →
        </Link>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: 'var(--night)', padding: '48px 60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--sage2)' }}>RupeeReady</div>
        <div style={{ display: 'flex', gap: 28 }}>
          {['How it works', 'Personas', 'About'].map(l => (
            <span key={l} style={{ fontSize: 13, color: 'rgba(200,217,168,0.35)', cursor: 'pointer', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(200,217,168,0.7)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(200,217,168,0.35)')}>
              {l}
            </span>
          ))}
        </div>
        <div style={{ fontSize: 12, color: 'rgba(200,217,168,0.2)' }}>Built for US companies going global</div>
      </footer>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.75)} }
        @keyframes marquee { to { transform: translateX(-50%); } }
      `}</style>
    </>
  )
}
