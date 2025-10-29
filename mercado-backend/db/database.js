// db/database.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // ssl: { rejectUnauthorized: false } // solo si usas PostgreSQL en la nube con SSL
});

pool.connect()
  .then(() => {
    console.log('Conexión a PostgreSQL exitosa ✅');
  })
  .catch(err => {
    console.error('Error al conectar con PostgreSQL ❌:', err.message);
  });

module.exports = pool;
