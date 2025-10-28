const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db_sql');

const Product = sequelize.define('Product', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  precio: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0.0,
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  }
}, {
  tableName: 'products'
});

// ASEGÚRATE DE QUE ESTA LÍNEA ESTÉ
module.exports = Product;