const { Client } = require('pg');
require('dotenv').config();

console.log('🔍 Testing Neon Database Connection...');
console.log('📍 DATABASE_URL exists:', !!process.env.DATABASE_URL);

if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL not found in .env file');
  process.exit(1);
}

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  },
  connectionTimeoutMillis: 10000, // 10 seconds
});

console.log('🔗 Attempting to connect...');

client.connect()
  .then(() => {
    console.log('✅ Successfully connected to Neon database!');
    return client.query('SELECT version()');
  })
  .then(result => {
    console.log('📊 PostgreSQL Version:', result.rows[0].version);
    return client.query('SELECT current_database()');
  })
  .then(result => {
    console.log('📁 Current Database:', result.rows[0].current_database);
    console.log('🎉 Database connection test PASSED!');
    client.end();
  })
  .catch(err => {
    console.error('❌ Database connection FAILED:');
    console.error('🔍 Error Code:', err.code);
    console.error('🔍 Error Message:', err.message);

    if (err.code === 'ENOTFOUND') {
      console.error('💡 Tip: Check if the hostname is correct');
    } else if (err.code === 'ECONNREFUSED') {
      console.error('💡 Tip: Check if the port is correct and database is running');
    } else if (err.message && err.message.includes('authentication failed')) {
      console.error('💡 Tip: Check username/password in connection string');
    } else if (err.message && err.message.includes('does not exist')) {
      console.error('💡 Tip: Check if the database name is correct');
    }

    console.error('🔍 Full Error:', err);
    client.end();
  });