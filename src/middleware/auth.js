const jwt = require('jsonwebtoken');

function verificarToken(req, res, next) {
  const encabezado = req.headers['authorization']; // "Bearer <token>"
  const token = encabezado && encabezado.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, usuario) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido o expirado' });
    }
    req.usuario = usuario; // { id, rol }
    next();
  });
}

module.exports = verificarToken;