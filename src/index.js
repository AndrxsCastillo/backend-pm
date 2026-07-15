const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./db');
const rutasAuth = require('./rutas/auth');
const rutasArtesanos = require('./rutas/artesanos');
const rutasProductos = require('./rutas/productos');

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint de salud: confirma que Express habla con PostgreSQL
app.get('/health', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT NOW()');
    res.json({ estado: 'ok', bd: 'conectada', hora: resultado.rows[0].now });
  } catch (err) {
    res.status(500).json({ estado: 'error', bd: 'sin conexión' });
  }
});

app.use('/auth', rutasAuth);
app.use('/artesanos', rutasArtesanos);
app.use('/productos', rutasProductos);

const PORT = process.env.PORT || 3000;
// 0.0.0.0 permite conexiones desde el teléfono en la misma red
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API escuchando en el puerto ${PORT}`);
});