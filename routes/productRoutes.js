const express = require('express');
const router = express.Router();
const { getProducts, createProduct } = require('../controllers/productController');
// La importación de 'protect' ya fue eliminada, lo cual es correcto.

// --- CAMBIOS AQUÍ ---
// Se ha eliminado la palabra 'protect' de ambas rutas.
router.route('/')
  .get(getProducts)
  .post(createProduct);

module.exports = router;
