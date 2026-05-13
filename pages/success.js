import Head from 'next/head';
import Link from 'next/link';

export default function Success() {
  return (
    <>
      <Head><title>Payment Complete — Quick Casino</title></Head>
      <div style={{ minHeight: '100vh', background: '#0a0a12', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.25rem', fontFamily: 'Inter, sans-serif', textAlign: 'center', padding: '2rem' }}>
        <div style={{ fontSize: '4rem' }}>✅</div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#f5c518' }}>Payment Complete!</h1>
        <p style={{ color: '#aaa', maxWidth: '420px', lineHeight: 1.7, fontSize: '1.05rem' }}>
          Your VIP prediction has been purchased.<br />
          Check your <strong style={{ color: '#fff' }}>Discord DMs</strong> — the winning tip will be sent automatically when the next eligible round opens.
        </p>
        <p style={{ color: '#555', fontSize: '0.85rem', maxWidth: '380px', lineHeight: 1.6 }}>
          For Matka &amp; Colour: you must have placed a real bet in the casino first. Your prediction will arrive for the round after that bet.
        </p>
        <Link href="/" style={{ marginTop: '1rem', background: '#f5c518', color: '#000', padding: '0.75rem 2rem', borderRadius: '0.6rem', fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem' }}>
          Buy Another →
        </Link>
      </div>
    </>
  );
}
