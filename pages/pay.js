import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Pay() {
  const { query } = useRouter();
  const tried = useRef(false);

  useEffect(() => {
    const sid = query.session_id;
    if (!sid || tried.current) return;

    const launch = () => {
      if (!window.Cashfree) return;
      tried.current = true;
      try {
        const cf = window.Cashfree({ mode: process.env.NEXT_PUBLIC_CF_MODE || 'production' });
        cf.checkout({ paymentSessionId: sid, redirectTarget: '_self' });
      } catch (e) { console.error(e); }
    };

    if (window.Cashfree) { launch(); return; }
    const s = document.createElement('script');
    s.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
    s.onload = launch;
    document.head.appendChild(s);
  }, [query.session_id]);

  return (
    <>
      <Head><title>Redirecting… — Quick Casino</title></Head>
      <div style={{ minHeight: '100vh', background: '#0a0a12', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', fontFamily: 'Inter, sans-serif' }}>
        <div style={{ fontSize: '3rem' }}>⏳</div>
        <h2 style={{ fontWeight: 700 }}>Redirecting to payment…</h2>
        <p style={{ color: '#666' }}>Please wait a moment.</p>
      </div>
    </>
  );
}
