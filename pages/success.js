import Head from 'next/head';
import Link from 'next/link';

export default function Success() {
  return (
    <>
      <Head><title>Payment Complete — Quick Casino</title></Head>
      <div style={{
        minHeight: '100vh',
        background: '#07000f',
        color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: '1.25rem',
        fontFamily: 'Inter, sans-serif', textAlign: 'center', padding: '2rem',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* bg glow */}
        <div style={{
          position: 'fixed', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse at 50% 40%, rgba(139,92,246,0.2) 0%, transparent 60%)',
        }} />

        <div style={{ fontSize: '4.5rem', animation: 'bounce 1s ease' }}>✅</div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#c4b5fd', letterSpacing: '-0.02em' }}>
          Payment Complete!
        </h1>
        <p style={{ color: '#9d78c8', maxWidth: '420px', lineHeight: 1.7, fontSize: '1rem' }}>
          Your VIP prediction has been purchased.<br />
          Check your <strong style={{ color: '#e9d5ff' }}>Discord DMs</strong> — the winning tip will be sent automatically when the next eligible round opens.
        </p>
        <p style={{
          color: '#4c1d95', fontSize: '0.82rem', maxWidth: '380px', lineHeight: 1.6,
          background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)',
          borderRadius: '0.75rem', padding: '0.85rem 1.1rem',
        }}>
          For Matka &amp; Colour: you must have placed a real bet in the casino first. Your prediction will arrive for the round after that bet.
        </p>
        <Link href="/" style={{
          marginTop: '0.5rem',
          background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
          color: '#fff', padding: '0.8rem 2rem',
          borderRadius: '0.6rem', fontWeight: 700,
          textDecoration: 'none', fontSize: '0.95rem',
        }}>
          Buy Another →
        </Link>
      </div>
    </>
  );
}
