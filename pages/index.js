import { useState } from 'react';
import Head from 'next/head';

const PRODUCTS = {
  matka: {
    id: 'matka',
    emoji: '🎲',
    name: 'Matka King',
    description: 'Get the winning number (0–9) delivered to your Discord DM the moment the round opens. Correct pick pays 9× your stake.',
    price: 8500,
    label: '₹8,500',
  },
  colour: {
    id: 'colour',
    emoji: '🎨',
    name: 'Colour Prediction',
    description: 'Know the winning colour (Green 2×, Red 2×, Violet 8×) before anyone else. Sent directly to your Discord the instant the round starts.',
    price: 7500,
    label: '₹7,500',
  },
};

const SLOTS = [
  { index: 0, emoji: '🍒', name: 'Cherry',  payout: '5×',   label: '₹1,000'  },
  { index: 1, emoji: '🍋', name: 'Lemon',   payout: '8×',   label: '₹2,900'  },
  { index: 2, emoji: '🔔', name: 'Bell',    payout: '12×',  label: '₹3,900'  },
  { index: 3, emoji: '⭐', name: 'Star',    payout: '25×',  label: '₹5,000'  },
  { index: 4, emoji: '💎', name: 'Diamond', payout: '50×',  label: '₹10,000' },
  { index: 5, emoji: '7️⃣', name: 'Seven',   payout: '100×', label: '₹22,000' },
  { index: 6, emoji: '🎰', name: 'Jackpot', payout: '250×', label: '₹50,000' },
];

const S = {
  header: { borderBottom: '1px solid #1e1e2e', padding: '1.25rem 2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', position: 'sticky', top: 0, background: '#0a0a12', zIndex: 10 },
  wrap:   { maxWidth: '960px', margin: '0 auto', padding: '3rem 1.5rem' },
  card:   { background: '#12121e', border: '1px solid #1e1e2e', borderRadius: '1rem', padding: '1.75rem', transition: 'border-color 0.2s, transform 0.15s' },
  btn:    { background: '#f5c518', color: '#000', border: 'none', borderRadius: '0.6rem', padding: '0.7rem 1.4rem', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem' },
  input:  { width: '100%', background: '#0a0a12', border: '1px solid #2a2a3e', borderRadius: '0.5rem', padding: '0.75rem 1rem', color: '#fff', fontSize: '1rem' },
  label:  { fontSize: '0.82rem', color: '#888', display: 'block', marginBottom: '0.4rem' },
};

export default function Home() {
  const [modal, setModal]       = useState(null); // { product, symbolIndex? }
  const [discordId, setDiscordId] = useState('');
  const [contact, setContact]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const openModal = (product, symbolIndex = null) => {
    setModal({ product, symbolIndex });
    setError('');
  };

  const getTitle = () => {
    if (!modal) return '';
    if (modal.product === 'slots') {
      const s = SLOTS[modal.symbolIndex];
      return `🎰 Slots — ${s.emoji} ${s.name} (${s.label})`;
    }
    const p = PRODUCTS[modal.product];
    return `${p.emoji} ${p.name} (${p.label})`;
  };

  const handleBuy = async () => {
    if (!/^\d{17,20}$/.test(discordId.trim()))
      return setError('Enter a valid Discord User ID (17–19 digit number).');
    if (!contact.trim())
      return setError('Enter your email or phone number.');

    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product: modal.product, symbolIndex: modal.symbolIndex, discordId: discordId.trim(), contact: contact.trim() }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Something went wrong.'); setLoading(false); return; }
      window.location.href = `/pay?session_id=${data.sessionId}`;
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>VIP Predictions — Quick Casino</title>
        <meta name="description" content="Buy VIP predictions for Matka, Colour, and Slots. Get winning tips delivered to your Discord DM." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Header */}
      <header style={S.header}>
        <span style={{ fontSize: '1.8rem' }}>🎯</span>
        <div>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f5c518' }}>VIP Predictions</h1>
          <p style={{ fontSize: '0.75rem', color: '#555' }}>Quick Casino • Exclusive Winning Tips</p>
        </div>
      </header>

      <main style={S.wrap}>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)', fontWeight: 800, marginBottom: '1rem', background: 'linear-gradient(135deg, #f5c518, #ff6b35)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Know Before Everyone Else
          </h2>
          <p style={{ color: '#888', fontSize: '1.05rem', maxWidth: '480px', margin: '0 auto', lineHeight: 1.6 }}>
            Get the winning number or colour delivered to your Discord DM the instant a round opens — before anyone else can bet.
          </p>
        </div>

        {/* Matka + Colour */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
          {Object.values(PRODUCTS).map(p => (
            <div key={p.id} style={S.card}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#f5c518'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e1e2e'; e.currentTarget.style.transform = 'none'; }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{p.emoji}</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{p.name}</h3>
              <p style={{ color: '#888', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>{p.description}</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '1.7rem', fontWeight: 800, color: '#f5c518' }}>{p.label}</span>
                <button style={S.btn} onClick={() => openModal(p.id)}>Buy Now →</button>
              </div>
            </div>
          ))}
        </div>

        {/* Slots */}
        <div style={{ ...S.card, marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '2rem' }}>🎰</span>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Slots Prediction</h3>
          </div>
          <p style={{ color: '#888', fontSize: '0.88rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
            Force your next spin to land a specific 3-of-a-kind. Delivered to your Discord DM instantly after payment.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '0.85rem' }}>
            {SLOTS.map(s => (
              <button key={s.index} onClick={() => openModal('slots', s.index)}
                style={{ background: '#0a0a12', border: '1px solid #1e1e2e', borderRadius: '0.75rem', padding: '1rem 0.5rem', cursor: 'pointer', color: '#fff', transition: 'all 0.15s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#f5c518'; e.currentTarget.style.background = '#16162a'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e1e2e'; e.currentTarget.style.background = '#0a0a12'; }}
              >
                <span style={{ fontSize: '1.9rem' }}>{s.emoji}</span>
                <span style={{ fontSize: '0.72rem', color: '#888' }}>{s.payout}</span>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f5c518' }}>{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* How it works */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h3 style={{ color: '#555', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>How it works</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {[
              { n: '1', t: 'Pick a product and pay securely via Cashfree UPI / Card' },
              { n: '2', t: 'Enter your Discord ID so we can DM you the prediction' },
              { n: '3', t: 'Receive the winning tip the moment the next round opens' },
            ].map(s => (
              <div key={s.n} style={{ background: '#12121e', borderRadius: '0.75rem', padding: '1.5rem' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#f5c518', marginBottom: '0.5rem' }}>{s.n}</div>
                <p style={{ color: '#888', fontSize: '0.88rem', lineHeight: 1.5 }}>{s.t}</p>
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: 'center', color: '#333', fontSize: '0.75rem' }}>
          Predictions are for informational purposes. Past accuracy does not guarantee future results.
        </p>
      </main>

      {/* Modal */}
      {modal && (
        <div onClick={() => setModal(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#12121e', border: '1px solid #2a2a3e', borderRadius: '1rem', padding: '2rem', width: '100%', maxWidth: '420px' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>{getTitle()}</h3>

            <label style={{ display: 'block', marginBottom: '1rem' }}>
              <span style={S.label}>Discord User ID</span>
              <input style={S.input} value={discordId} onChange={e => setDiscordId(e.target.value)} placeholder="Right-click your name → Copy User ID" />
            </label>

            <label style={{ display: 'block', marginBottom: '1.5rem' }}>
              <span style={S.label}>Email or Phone</span>
              <input style={S.input} value={contact} onChange={e => setContact(e.target.value)} placeholder="email@example.com  or  9999999999" />
            </label>

            {error && <p style={{ color: '#e74c3c', fontSize: '0.85rem', marginBottom: '1rem' }}>{error}</p>}

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setModal(null)} style={{ flex: 1, background: 'transparent', border: '1px solid #2a2a3e', borderRadius: '0.5rem', padding: '0.75rem', color: '#888', cursor: 'pointer' }}>
                Cancel
              </button>
              <button onClick={handleBuy} disabled={loading} style={{ ...S.btn, flex: 2, opacity: loading ? 0.65 : 1 }}>
                {loading ? 'Processing…' : 'Pay Now →'}
              </button>
            </div>
            <p style={{ textAlign: 'center', color: '#333', fontSize: '0.72rem', marginTop: '1rem' }}>🔒 Secured by Cashfree Payments</p>
          </div>
        </div>
      )}
    </>
  );
}
