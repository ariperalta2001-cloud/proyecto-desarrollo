const Product = require('../models/Product'); // Importamos el modelo Sequelize

// @desc    Obtener todos los productos (READ)
// @route   GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.findAll(); // Método de Sequelize
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message });
  }
};

// @desc    Crear un producto (CREATE)
// @route   POST /api/products
exports.createProduct = async (req, res) => {
  const { nombre, precio, stock } = req.body;
  try {
    const newProduct = await Product.create({ // Método de Sequelize
      nombre,
      precio,
      stock,
    });
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Datos inválidos', error: error.message });
  }
};