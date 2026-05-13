import pool from '../../lib/db';

const PRICES = {
  matka: 850000,
  colour: 750000,
};
const SLOTS_PRICES = [100000, 290000, 390000, 500000, 1000000, 2200000, 5000000];

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { product, symbolIndex, discordId, contact } = req.body;

  if (!/^\d{17,20}$/.test(discordId))
    return res.status(400).json({ error: 'Invalid Discord User ID.' });
  if (!contact || !contact.trim())
    return res.status(400).json({ error: 'Contact is required.' });
  if (!['matka', 'colour', 'slots'].includes(product))
    return res.status(400).json({ error: 'Invalid product.' });
  if (product === 'slots' && (symbolIndex < 0 || symbolIndex > 6 || !Number.isInteger(symbolIndex)))
    return res.status(400).json({ error: 'Invalid symbol index.' });

  const pricePaise = product === 'slots' ? SLOTS_PRICES[symbolIndex] : PRICES[product];
  const orderId = `vip_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const isEmail = contact.includes('@');
  const customerEmail = isEmail ? contact.trim() : 'noreply@quickcasino.in';
  const customerPhone = isEmail ? '9999999999' : contact.trim().replace(/\D/g, '').slice(0, 10).padStart(10, '0');

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const cfPayload = {
    order_id: orderId,
    order_amount: (pricePaise / 100).toFixed(2),
    order_currency: 'INR',
    customer_details: {
      customer_id: discordId,
      customer_email: customerEmail,
      customer_phone: customerPhone,
    },
    order_meta: {
      return_url: `${baseUrl}/success`,
      notify_url: `${baseUrl}/api/webhook`,
    },
  };

  const cfRes = await fetch('https://api.cashfree.com/pg/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-client-id': process.env.CASHFREE_APP_ID,
      'x-client-secret': process.env.CASHFREE_SECRET_KEY,
      'x-api-version': '2023-08-01',
    },
    body: JSON.stringify(cfPayload),
  });

  const cfData = await cfRes.json();
  if (!cfRes.ok || !cfData.payment_session_id) {
    console.error('Cashfree order error:', cfData);
    return res.status(502).json({ error: 'Payment gateway error. Please try again.' });
  }

  const db = await pool.connect();
  try {
    await db.query(
      `INSERT INTO prediction_purchases
        (discord_id, email, phone, product, slots_symbol_index, price_paise, cashfree_order_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        discordId,
        isEmail ? contact.trim() : null,
        isEmail ? null : customerPhone,
        product,
        product === 'slots' ? symbolIndex : null,
        pricePaise,
        orderId,
      ]
    );
  } finally {
    db.release();
  }

  return res.status(200).json({ sessionId: cfData.payment_session_id });
}
