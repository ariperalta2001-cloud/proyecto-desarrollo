const jwt = require('jsonwebtoken');
// 1. Importamos el modelo de SQL, que es nuestra "fuente de verdad"
const User = require('../models/UserSQL');

exports.protect = async (req, res, next) => {
  let token;

  // 2. Verificamos que el encabezado de autorización exista Y comience con "Bearer"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extraemos el token
      token = req.headers.authorization.split(' ')[1];
      
      // Verificamos el token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 3. Usamos la función de Sequelize 'findByPk' para encontrar al usuario
      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password'] }
      });

      next(); // Si todo es correcto, continuamos
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'No autorizado, token falló' });
    }
  }

  // 4. Si no se encontró un token, simplemente devolvemos un error.
  // La clave es que esto NO crashea el servidor.
  if (!token) {
    return res.status(401).json({ message: 'No autorizado, no hay token' });
  }
};

