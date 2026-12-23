const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL;

function shouldUseSsl(url) {
  if (!url) return false;
  if (process.env.DB_SSL === 'false') return false;
  if (process.env.DB_SSL === 'true') return true;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    const sslMode = (parsed.searchParams.get('sslmode') || '').toLowerCase();
    if (sslMode === 'disable') return false;
    if (['require', 'verify-ca', 'verify-full'].includes(sslMode)) return true;
    if (['localhost', '127.0.0.1', '::1', '[::1]'].includes(host)) return false;
    return true;
  } catch {
    return false;
  }
}

const pool = new Pool({
  connectionString,
  ssl: shouldUseSsl(connectionString) ? { rejectUnauthorized: false } : false
});

module.exports = pool;