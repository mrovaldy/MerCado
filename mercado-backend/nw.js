// probarConexion.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'db/mercado.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar a la base de datos:', err.message);
    return;
  }
  console.log('Conectado correctamente a mercado.db');
});

db.all('SELECT * FROM publicaciones', [], (err, rows) => {
  if (err) {
    console.error('Error al leer publicaciones:', err.message);
  } else {
    console.log('Publicaciones encontradas:');
    console.log(rows);
  }
  db.close();
});
