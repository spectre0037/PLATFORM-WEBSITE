import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// Use the connection string provided in your Supabase dashboard settings
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Required for secure cloud routing over public internet parameters
  }
});

pool.on('connect', () => {
  console.log('⚡ Supabase PostgreSQL Connection Pool established successfully.');
});

pool.on('error', (err) => {
  console.error('❌ Unexpected database connection degradation:', err);
});