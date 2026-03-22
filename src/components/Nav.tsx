'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px',
        background: scrolled ? 'rgba(245,240,232,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--linen2)' : '1px solid transparent',
        transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
      }}
    >
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
        <div style={{
          width: 30, height: 30, background: 'var(--forest)', borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500, color: 'var(--sage2)',
        }}>₹</div>
        <span style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--forest)' }}>
          RupeeReady
        </span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
        {['How it works', 'Personas', 'Pricing'].map(label => (
          <span key={label} style={{ fontSize: 14, color: 'var(--stone)', cursor: 'pointer', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--forest)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--stone)')}>
            {label}
          </span>
        ))}
        <Link href="/simulator" style={{
          background: 'var(--forest)', color: 'var(--sage2)',
          border: 'none', padding: '9px 20px', borderRadius: 7,
          fontSize: 13, fontFamily: 'var(--font-sans)', fontWeight: 500,
          textDecoration: 'none', cursor: 'pointer',
          transition: 'opacity 0.2s',
        }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
          Check my pricing →
        </Link>
      </div>
    </nav>
  )
}
