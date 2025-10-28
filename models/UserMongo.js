const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Este es el schema para la COPIA que se guarda en MongoDB.
const UserMongoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  apellidos: {
    type: String,
    required: true,
  },
  correo: {
    type: String,
    required: true,
    // No ponemos 'unique' aquí para evitar conflictos si la base de datos de Mongo
    // se desincroniza. La validación principal la hace MySQL.
  },
  numeroDeTelefono: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
}, { timestamps: true });

// Middleware para encriptar la contraseña ANTES de guardar en MongoDB
UserMongoSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// El nombre 'UserMongo' aquí es solo para la exportación, la colección se llamará 'usermongos'
// o podemos forzar el nombre 'users' si lo necesitamos, pero no es crucial para el respaldo.
module.exports = mongoose.model('UserMongo', UserMongoSchema);
