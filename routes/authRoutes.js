const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
const { check } = require('express-validator');
const { handleValidationErrors } = require('../middleware/validationMiddleware');

// @route   POST /api/auth/register
router.post(
  '/register',
  [
    check('nombre', 'El nombre es obligatorio').not().isEmpty(),
    check('apellidos', 'Los apellidos son obligatorios').not().isEmpty(), // NUEVO
    check('correo', 'Por favor incluya un correo válido').isEmail(),
    check('numeroDeTelefono', 'El número de teléfono es obligatorio').not().isEmpty(), // CAMBIADO
    check('password', 'La contraseña debe tener 6 o más caracteres').isLength({ min: 6 }),
  ],
  handleValidationErrors,
  registerUser
);

// @route   POST /api/auth/login
router.post(
  '/login',
  [
    check('correo', 'Por favor incluya un correo válido').isEmail(),
    check('password', 'La contraseña es obligatoria').exists(),
  ],
  handleValidationErrors,
  loginUser
);

module.exports = router;