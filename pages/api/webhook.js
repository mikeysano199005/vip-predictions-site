import crypto from 'crypto';
import pool from '../../lib/db';

export const config = { api: { bodyParser: false } };

const readRawBody = (req) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const rawBody = await readRawBody(req);

  const timestamp = req.headers['x-webhook-timestamp'];
  const signature = req.headers['x-webhook-signature'];

  if (!timestamp || !signature) return res.status(400).end('Missing headers');

  const expected = crypto
    .createHmac('sha256', process.env.CASHFREE_WEBHOOK_SECRET)
    .update(timestamp + rawBody)
    .digest('base64');

  if (expected !== signature) return res.status(401).end('Invalid signature');

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return res.status(400).end('Bad JSON');
  }

  // Only handle successful payment events
  if (event?.data?.payment?.payment_status !== 'SUCCESS') return res.status(200).end('ignored');

  const orderId = event?.data?.order?.order_id;
  if (!orderId) return res.status(400).end('No order id');

  const db = await pool.connect();
  try {
    await db.query(
      `UPDATE prediction_purchases
       SET paid_at = now()
       WHERE cashfree_order_id = $1
         AND paid_at IS NULL`,
      [orderId]
    );
  } finally {
    db.release();
  }

  return res.status(200).json({ ok: true });
}
