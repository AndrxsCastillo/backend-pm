const express = require('express');
const pool = require('../db');

const router = express.Router();

// GET /artesanos
router.get('/', async (req, res) => {
  try {
    const resultado = await pool.query(
      'SELECT * FROM artesanos ORDER BY nombre'
    );
    res.json(resultado.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al consultar artesanos' });
  }
});

// GET /artesanos/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await pool.query(
      'SELECT * FROM artesanos WHERE id = $1',
      [id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Artesano no encontrado' });
    }
    res.json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al consultar el artesano' });
  }
});

module.exports = router;