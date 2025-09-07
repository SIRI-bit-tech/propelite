import { Pool } from 'pg';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  },
  // Fix: Use only valid properties
  max: 5,
  min: 1,
  idleTimeoutMillis: 60000,
  connectionTimeoutMillis: 20000,
});

pool.on('connect', (client) => {
  console.log('✅ Database pool connection established');
});

pool.on('error', (err, client) => {
  console.error('❌ Database pool error:', err.message);
});

export default pool;