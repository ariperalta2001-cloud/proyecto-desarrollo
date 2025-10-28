const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const { sequelize } = require('../config/db_sql');

const UserSQL = sequelize.define('UserSQL', {
  // El 'id' (INTEGER, PrimaryKey, AutoIncrement) se crea automáticamente
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  apellidos: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  correo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true, // Asegura que no haya correos repetidos
    validate: {
      isEmail: true, // Valida que sea un formato de email
    },
  },
  numeroDeTelefono: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true, // Asegura que no haya teléfonos repetidos
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'users', // La tabla se llamará 'users' en MySQL
  hooks: {
    // ¡¡CAMBIO IMPORTANTE!!
    // Este "hook" se ejecuta ANTES de crear un usuario
    // Es el equivalente de Sequelize al 'pre.save' de Mongoose
    beforeCreate: async (user) => {
      if (user.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
  },
});

// Método para comparar la contraseña (para el login)
// Es el equivalente de Sequelize al 'matchPassword' de Mongoose
UserSQL.prototype.validPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = UserSQL;
