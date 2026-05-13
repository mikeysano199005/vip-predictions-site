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
    tag: 'Most Popular',
  },
  colour: {
    id: 'colour',
    emoji: '🎨',
    name: 'Colour Prediction',
    description: 'Know the winning colour (Green 2×, Red 2×, Violet 8×) before anyone else. Delivered to your Discord the instant the round starts.',
    price: 7500,
    label: '₹7,500',
    tag: 'High Accuracy',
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

export default function Home() {
  const [modal, setModal]           = useState(null);
  const [discordId, setDiscordId]   = useState('');
  const [contact, setContact]       = useState('');
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState('');

  const openModal = (product, symbolIndex = null) => {
    setModal({ product, symbolIndex });
    setDiscordId('');
    setContact('');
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
        body: JSON.stringify({
          product: modal.product,
          symbolIndex: modal.symbolIndex,
          discordId: discordId.trim(),
          contact: contact.trim(),
        }),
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      </Head>

      {/* Header */}
      <header className="header">
        <span className="header-logo">🎯</span>
        <div>
          <div className="header-title">VIP Predictions</div>
          <div className="header-sub">Quick Casino • Exclusive Winning Tips</div>
        </div>
        <span className="header-badge">🔒 Secured by Cashfree</span>
      </header>

      <main className="wrap">

        {/* Hero */}
        <div className="hero fade-up">
          <span className="hero-icon float-anim">🏆</span>
          <h1 className="hero-title">Know Before<br />Everyone Else</h1>
          <p className="hero-sub">
            Get the exact winning result delivered straight to your Discord DM — before the round opens.
          </p>
          <div className="hero-pills">
            <span className="hero-pill">⚡ Instant Delivery</span>
            <span className="hero-pill">🔐 100% Secure Payment</span>
            <span className="hero-pill">🎯 High Accuracy</span>
            <span className="hero-pill">💬 Discord DM</span>
          </div>
        </div>

        {/* Round Predictions */}
        <div className="fade-up-d1">
          <div className="section-label">
            <span className="section-label-text">Round Predictions</span>
            <span className="section-label-line" />
          </div>
          <div className="card-grid">
            {Object.values(PRODUCTS).map((p, i) => (
              <div key={p.id} className="card" style={{ animationDelay: `${i * 0.08}s` }}>
                {p.tag && (
                  <span style={{
                    position: 'absolute', top: '1rem', right: '1rem',
                    background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.4)',
                    color: '#c4b5fd', fontSize: '0.65rem', fontWeight: 700,
                    padding: '0.2rem 0.6rem', borderRadius: '999px', letterSpacing: '0.05em',
                  }}>
                    {p.tag}
                  </span>
                )}
                <span className="card-icon">{p.emoji}</span>
                <div className="card-name">{p.name}</div>
                <p className="card-desc">{p.description}</p>
                <div className="card-footer">
                  <span className="card-price">{p.label}</span>
                  <button className="btn" onClick={() => openModal(p.id)}>Buy Now →</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slots */}
        <div className="fade-up-d2" style={{ marginTop: '2rem' }}>
          <div className="section-label">
            <span className="section-label-text">Slots Predictions</span>
            <span className="section-label-line" />
          </div>
          <div className="slots-card">
            <div className="slots-header">
              <span style={{ fontSize: '2rem' }}>🎰</span>
              <div>
                <div className="slots-title">Force Your Next Spin</div>
              </div>
            </div>
            <p className="slots-desc">
              Pick a symbol — your next spin will land three of a kind. Prediction delivered to your Discord DM instantly after payment.
            </p>
            <div className="slots-grid">
              {SLOTS.map(s => (
                <button key={s.index} className="slot-btn" onClick={() => openModal('slots', s.index)}>
                  <span className="slot-emoji">{s.emoji}</span>
                  <span style={{ fontSize: '0.75rem', color: '#c4b5fd', fontWeight: 700 }}>{s.name}</span>
                  <span className="slot-mult">{s.payout}</span>
                  <span className="slot-price">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* How it works */}
        <div className="fade-up-d3" style={{ marginTop: '2.5rem' }}>
          <div className="section-label">
            <span className="section-label-text">How It Works</span>
            <span className="section-label-line" />
          </div>
          <div className="steps-grid">
            {[
              { n: '1', icon: '💳', t: 'Pick a product and pay securely via Cashfree UPI / Card' },
              { n: '2', icon: '🆔', t: 'Enter your Discord User ID so we can DM you the prediction' },
              { n: '3', icon: '🎯', t: 'Receive the winning tip the moment the next round opens' },
            ].map(s => (
              <div key={s.n} className="step-card">
                <div className="step-num">{s.icon}</div>
                <p className="step-text">{s.t}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="footer-note fade-up-d4">
          Predictions are for informational purposes. Past accuracy does not guarantee future results.
        </p>
      </main>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-title">{getTitle()}</div>

            <label style={{ display: 'block', marginBottom: '1rem' }}>
              <span className="modal-label">Discord User ID</span>
              <input
                className="modal-input"
                value={discordId}
                onChange={e => setDiscordId(e.target.value)}
                placeholder="Right-click your name → Copy User ID"
              />
            </label>

            <label style={{ display: 'block', marginBottom: '1.5rem' }}>
              <span className="modal-label">Email or Phone</span>
              <input
                className="modal-input"
                value={contact}
                onChange={e => setContact(e.target.value)}
                placeholder="email@example.com  or  9999999999"
              />
            </label>

            {error && <p className="modal-error">{error}</p>}

            <div className="modal-row">
              <button onClick={() => setModal(null)} className="btn-ghost" style={{ flex: 1 }}>
                Cancel
              </button>
              <button onClick={handleBuy} disabled={loading} className="btn" style={{ flex: 2 }}>
                {loading ? '⏳ Processing…' : 'Pay Now →'}
              </button>
            </div>
            <p className="modal-secure">🔒 Secured by Cashfree Payments</p>
          </div>
        </div>
      )}
    </>
  );
}
