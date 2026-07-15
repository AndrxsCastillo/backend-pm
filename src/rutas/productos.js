const express = require('express');
const pool = require('../db');
const verificarToken = require('../middleware/auth');

const router = express.Router();

// Todas las rutas de productos requieren token
router.use(verificarToken);

// GET /productos
router.get('/', async (req, res) => {
  try {
    const resultado = await pool.query(
      `SELECT p.*, a.nombre AS artesano
       FROM productos p
       JOIN artesanos a ON a.id = p.artesano_id
       WHERE p.activo = TRUE
       ORDER BY p.id`
    );
    res.json(resultado.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al consultar productos' });
  }
});

// POST /productos — solo rol artesano o admin
router.post('/', async (req, res) => {
  try {
    if (req.usuario.rol === 'comprador') {
      return res.status(403).json({ error: 'Rol sin permisos para publicar' });
    }

    const { artesano_id, nombre, descripcion, precio_inicial } = req.body;
    const resultado = await pool.query(
      `INSERT INTO productos (artesano_id, nombre, descripcion, precio_inicial)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [artesano_id, nombre, descripcion, precio_inicial]
    );
    res.status(201).json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear el producto' });
  }
});

// POST /productos/:id/ofertas — pujar en una subasta
router.post('/:id/ofertas', async (req, res) => {
  try {
    const { id } = req.params;
    const { monto } = req.body;

    const resultado = await pool.query(
      `INSERT INTO ofertas (producto_id, usuario_id, monto)
       VALUES ($1, $2, $3) RETURNING *`,
      [id, req.usuario.id, monto]
    );
    res.status(201).json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al registrar la oferta' });
  }
});

module.exports = router;