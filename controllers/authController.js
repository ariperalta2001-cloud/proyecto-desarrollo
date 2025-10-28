// --- 1. Importar AMBOS modelos de Usuario ---
const UserSQL = require('../models/UserSQL');
const UserMongo = require('../models/UserMongo');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Registrar un nuevo usuario en AMBAS bases de datos
exports.registerUser = async (req, res) => {
  const { nombre, apellidos, correo, numeroDeTelefono, password } = req.body;

  try {
    // --- ¡¡ESTE ES EL ARREGLO!! ---
    // --- 2. Validar que el usuario no exista en NINGUNA de las dos bases de datos ---
    const userExistsInSQL = await UserSQL.findOne({ where: { correo: correo } });
    const userExistsInMongo = await UserMongo.findOne({ correo: correo });

    if (userExistsInSQL || userExistsInMongo) {
      return res.status(400).json({ message: 'El correo electrónico ya está registrado.' });
    }
    // (Opcional: podrías añadir una validación similar para numeroDeTelefono si quieres)

    // --- 3. Crear el usuario en MySQL ---
    const userInSQL = await UserSQL.create({
      nombre,
      apellidos,
      correo,
      numeroDeTelefono,
      password,
    });

    if (!userInSQL) {
      return res.status(400).json({ message: 'No se pudo registrar el usuario en MySQL' });
    }

    // --- 4. Si MySQL fue exitoso, crear el usuario en MongoDB ---
    await UserMongo.create({
        nombre,
        apellidos,
        correo,
        numeroDeTelefono,
        password,
    });

    // --- 5. Enviar la respuesta de éxito ---
    res.status(201).json({ message: 'Usuario registrado exitosamente en ambas bases de datos' });

  } catch (error) {
    console.error("ERROR DURANTE EL REGISTRO DUAL:", error);
    res.status(500).json({ message: 'Error del servidor durante el registro', error: error.message });
  }
};

// @desc    Autenticar un usuario desde MySQL (Nuestra "fuente de verdad")
exports.loginUser = async (req, res) => {
  const { correo, password } = req.body;

  try {
    const user = await UserSQL.findOne({ where: { correo: correo } });

    if (user && (await user.validPassword(password))) {
      res.json({
        id: user.id,
        nombre: user.nombre,
        apellidos: user.apellidos,
        correo: user.correo,
        numeroDeTelefono: user.numeroDeTelefono,
        token: generateToken(user.id),
      });
    } else {
      res.status(401).json({ message: 'Correo o contraseña inválidos' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
