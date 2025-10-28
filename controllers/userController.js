// Usaremos el modelo de SQL para todas las operaciones
const User = require('../models/UserSQL');

// OBTENER TODOS los usuarios (READ) - Sin cambios
exports.getUsers = async (req, res) => {
    try {
      const users = await User.findAll({
        attributes: { exclude: ['password'] }
      });
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: 'Error del servidor' });
    }
};

// --- NUEVA FUNCIÓN ---
// OBTENER UN SOLO usuario por ID (READ ONE)
// @route GET /api/users/:id
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] }
    });
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'Usuario no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// --- FUNCIÓN ACTUALIZADA ---
// ACTUALIZAR un usuario (UPDATE)
// @route PUT /api/users/:id
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (user) {
      // Actualizamos los campos que vengan en el body
      user.nombre = req.body.nombre || user.nombre;
      user.apellidos = req.body.apellidos || user.apellidos;
      user.correo = req.body.correo || user.correo;
      user.numeroDeTelefono = req.body.numeroDeTelefono || user.numeroDeTelefono;

      const updatedUser = await user.save();
      res.json(updatedUser);
    } else {
      res.status(404).json({ message: 'Usuario no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// --- FUNCIÓN ACTUALIZADA ---
// ELIMINAR un usuario (DELETE)
// @route DELETE /api/users/:id
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (user) {
      await user.destroy(); // Método de Sequelize para eliminar
      res.json({ message: 'Usuario eliminado' });
    } else {
      res.status(404).json({ message: 'Usuario no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
