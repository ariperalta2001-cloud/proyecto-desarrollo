const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.SQL_DB_NAME,
  process.env.SQL_USER,
  process.env.SQL_PASSWORD,
  {
    host: process.env.SQL_HOST,
    dialect: process.env.SQL_DIALECT,
    logging: false,
  }
);

const connectSQL = async () => {
  try {
    await sequelize.authenticate();
    console.log('MySQL Conectado...');
    
    // ESTA ES LA LÍNEA QUE CREA LAS TABLAS
    await sequelize.sync({ force: false }); 
    
  } catch (error) {
    console.error('Error al conectar a MySQL:', error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectSQL };