import pkg from 'pg';
const { Pool } = pkg;

let pool;
function getPool() {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 1,
    });
  }
  return pool;
}

export const q = (text, params) => getPool().query(text, params);
