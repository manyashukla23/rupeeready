import Link from 'next/link'
import Nav from '@/components/Nav'

export default function SuccessPage({
  searchParams,
}: {
  searchParams: { session_id?: string }
}) {
  const sid = searchParams.session_id
  return (
    <>
      <Nav />
      <div style={{ minHeight: '100vh', background: 'var(--cream)', padding: '120px 32px 80px', textAlign: 'center' }}>
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 42, color: 'var(--forest)', marginBottom: 12 }}>Thank you</div>
          <p style={{ fontSize: 16, color: 'var(--stone)', lineHeight: 1.65, marginBottom: 28 }}>
            Your payment went through Stripe in INR. This is a portfolio demo — you can extend this page with downloads, email capture, or webhook fulfillment.
          </p>
          {sid && (
            <p style={{ fontSize: 12, color: 'var(--stone)', opacity: 0.65, marginBottom: 28, wordBreak: 'break-all' }}>
              Session: {sid}
            </p>
          )}
          <Link href="/" style={{ display: 'inline-block', background: 'var(--forest)', color: 'var(--sage2)', padding: '14px 28px', borderRadius: 8, fontSize: 15, textDecoration: 'none', fontFamily: 'var(--font-sans)', fontWeight: 500 }}>
            Back to RupeeReady
          </Link>
        </div>
      </div>
    </>
  )
}
