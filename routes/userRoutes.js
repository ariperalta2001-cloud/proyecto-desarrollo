const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} = require('../controllers/userController');
// La importación de 'protect' se elimina de aquí.

// --- CAMBIOS AQUÍ ---
// Se ha eliminado la palabra 'protect' de todas las rutas de usuario.
router.route('/').get(getUsers);

router.route('/:id')
  .get(getUserById)
  .put(updateUser)
  .delete(deleteUser);

module.exports = router;

